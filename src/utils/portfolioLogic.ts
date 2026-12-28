import type {
  ContactFormErrors,
  ContactFormValues,
  ProjectFilter,
  ProjectItem,
} from '../types/portfolio';

export function filterProjects(
  projects: ProjectItem[],
  statusFilter: ProjectFilter,
  query: string
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesStatus =
      statusFilter === 'All' || project.status === statusFilter;
    if (!matchesStatus) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.summary,
      project.category,
      project.role,
      project.status,
      project.year,
      ...project.tools,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getAdjacentProject(
  projects: ProjectItem[],
  currentId: string,
  direction: 'next' | 'prev'
): ProjectItem | null {
  if (projects.length === 0) {
    return null;
  }

  const currentIndex = projects.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) {
    return projects[0];
  }

  const delta = direction === 'next' ? 1 : -1;
  const targetIndex =
    (currentIndex + delta + projects.length) % projects.length;
  return projects[targetIndex];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.message.trim().length < 15) {
    errors.message =
      'Please share a brief message (at least 15 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = `[ECHO Portfolio] ${values.scope} — ${values.name.trim()}`;
  const bodyLines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Topic: ${values.scope}`,
    '',
    values.message.trim(),
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
