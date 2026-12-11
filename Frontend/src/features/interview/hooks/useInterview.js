import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf,
} from '../services/interview.api.js';
import { InterviewContext } from '../interview-context.js';

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId } = useParams();
  const [request, setRequest] = useState({ status: 'idle' });
  const [actionError, setActionError] = useState(null);
  if (!context) throw new Error('useInterview must be used within InterviewProvider');
  const { loading, setLoading, report, setReport, reports, setReports } = context;

  useEffect(() => {
    let active = true;
    const key = interviewId ?? null;
    const promise = interviewId ? getInterviewReportById(interviewId) : getAllInterviewReports();
    promise.then(data => {
      if (!active) return;
      if (interviewId) setReport(data.interviewReport);
      else setReports(data.interviewReports);
      setRequest({ key, status: 'loaded' });
    }).catch(() => {
      if (active) setRequest({ key, status: 'error' });
    });
    return () => { active = false; };
  }, [interviewId, setReport, setReports]);

  const generateReport = async (input) => {
    setLoading(true);
    setActionError(null);
    try {
      const data = await generateInterviewReport(input);
      setReport(data.InterviewReport);
      return data.InterviewReport;
    } catch (error) {
      setActionError(error.response?.data?.message ?? 'Could not generate a plan. Check your input and try again.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getResumePdf = async (interviewReportId) => {
    setActionError(null);
    try {
      const blob = await generateResumePdf({ interviewReportId });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `resume_${interviewReportId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setActionError('Could not download the résumé PDF. Please try again.');
    }
  };

  const current = request.key === (interviewId ?? null);
  const readError = current && request.status === 'error'
    ? (interviewId ? 'Could not load this saved plan.' : 'Could not load saved plans.')
    : null;

  return {
    loading: loading || (!!interviewId && !current),
    error: actionError || readError,
    report: current && request.status === 'loaded' ? report : null,
    reports,
    generateReport,
    getResumePdf,
  };
};
