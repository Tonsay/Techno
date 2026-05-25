// Utility functions for SLA status and styling
export const calculateSLAStatus = (deadline) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const hoursRemaining = (deadlineDate - now) / (1000 * 60 * 60);

  if (hoursRemaining < 0) {
    return {
      status: 'overdue',
      label: `Overdue by ${Math.abs(Math.floor(hoursRemaining))}h`,
      icon: 'warning',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      borderColor: 'border-red-200',
    };
  } else if (hoursRemaining < 24) {
    return {
      status: 'critical',
      label: `${Math.floor(hoursRemaining)}h Remaining`,
      icon: 'warning',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      borderColor: 'border-red-200',
    };
  } else if (hoursRemaining < 72) {
    return {
      status: 'warning',
      label: `${Math.ceil(hoursRemaining / 24)} Days Left`,
      icon: 'clock',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      borderColor: 'border-amber-200',
    };
  } else {
    return {
      status: 'healthy',
      label: `${Math.ceil(hoursRemaining / 24)} Days Left`,
      icon: 'check',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      borderColor: 'border-green-200',
    };
  }
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
