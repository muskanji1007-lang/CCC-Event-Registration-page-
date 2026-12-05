const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    const networkError = new Error(
      'Unable to reach the registration server. Please check your internet connection or try again in a moment.'
    );
    networkError.status = 0;
    networkError.isNetworkError = true;
    throw networkError;
  }

  const contentType = response.headers.get('content-type') || '';
  let data = null;

  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  } else {
    const text = await response.text().catch(() => '');
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    let fallbackMessage = `Request failed with status ${response.status}.`;
    if (response.status === 429) {
      fallbackMessage = 'Too many requests. Please wait a short while before trying again.';
    } else if (response.status >= 500) {
      fallbackMessage = 'Server error occurred while processing your request. Please try again shortly.';
    }

    const detailMessage =
      Array.isArray(data?.details) && data.details.length > 0
        ? data.details.map((item) => item?.message || item).filter(Boolean).join(' ')
        : '';

    const message = data?.message || detailMessage || data?.error || fallbackMessage;
    const error = new Error(message);
    error.status = response.status;
    error.errorTitle = data?.error || '';
    error.details = data?.details || [];
    error.data = data;
    throw error;
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Unexpected non-JSON response received from the server.');
  }

  return data;
}

export function buildRegistrationPayload({ registrationType, teamName, leader, teammate }) {
  const trimmedTeamName = teamName.trim();

  if (registrationType === 'solo') {
    return {
      registrationType: 'solo',
      teamName: trimmedTeamName,
      fullName: leader.fullName.trim(),
      studentNumber: leader.studentNumber.trim(),
      collegeEmail: leader.collegeEmail.trim(),
      phone: leader.phone.trim(),
      branch: leader.branch,
      gender: leader.gender,
      residence: leader.residence,
    };
  }

  return {
    registrationType: 'team',
    teamName: trimmedTeamName,
    members: [
      {
        fullName: leader.fullName.trim(),
        studentNumber: leader.studentNumber.trim(),
        collegeEmail: leader.collegeEmail.trim(),
        phone: leader.phone.trim(),
        branch: leader.branch,
        gender: leader.gender,
        residence: leader.residence,
        isLeader: true,
      },
      {
        fullName: teammate.fullName.trim(),
        studentNumber: teammate.studentNumber.trim(),
        collegeEmail: teammate.collegeEmail.trim(),
        phone: teammate.phone.trim(),
        branch: teammate.branch,
        gender: teammate.gender,
        residence: teammate.residence,
        isLeader: false,
      },
    ],
  };
}

export const apiService = {
  generateCollegeEmail: (fullName, studentNumber) =>
    request('/api/otp/generate-email', {
      method: 'POST',
      body: JSON.stringify({
        fullName: fullName.trim(),
        studentNumber: studentNumber.trim(),
      }),
    }),

  sendOtp: ({ fullName, studentNumber, email, turnstileToken }) =>
    request('/api/otp/send', {
      method: 'POST',
      body: JSON.stringify({
        fullName: fullName.trim(),
        studentNumber: studentNumber.trim(),
        ...(email ? { email: email.trim() } : {}),
        turnstileToken,
        turnstileAction: 'otp_send',
      }),
    }),

  resendOtp: ({ fullName, studentNumber, email, turnstileToken }) =>
    request('/api/otp/resend', {
      method: 'POST',
      body: JSON.stringify({
        fullName: fullName.trim(),
        studentNumber: studentNumber.trim(),
        ...(email ? { email: email.trim() } : {}),
        turnstileToken,
        turnstileAction: 'otp_send',
      }),
    }),

  verifyOtp: ({ email, otp }) =>
    request('/api/otp/verify', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        otp: otp.trim(),
      }),
    }),

  reviewRegistration: (registrationPayload) =>
    request('/api/registrations/review', {
      method: 'POST',
      body: JSON.stringify(registrationPayload),
    }),

  submitRegistration: (registrationPayload) =>
    request('/api/registrations', {
      method: 'POST',
      body: JSON.stringify(registrationPayload),
    }),

  getRegistrationReceipt: (registrationId, studentNumber) =>
    request(
      `/api/registrations/${encodeURIComponent(registrationId.trim())}?studentNumber=${encodeURIComponent(
        studentNumber.trim()
      )}`,
      {
        method: 'GET',
      }
    ),
};
