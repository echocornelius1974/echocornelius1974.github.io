import test from 'node:test';
import assert from 'node:assert/strict';
import type { ProjectItem } from '../types/portfolio';
import {
  buildMailtoHref,
  filterProjects,
  getAdjacentProject,
  hasValidationErrors,
  validateContactForm,
} from './portfolioLogic';

const sampleProjects: ProjectItem[] = [
  {
    id: 'smirk',
    title: 'Smirk',
    category: 'Phishing Detection & Simulation',
    status: 'Built',
    year: '2026',
    role: 'Creator & Developer',
    summary: 'A phishing detection tool and interactive awareness simulator.',
    problem: 'Users often struggle to spot subtle phishing indicators.',
    approach: 'Built URL and message inspection with simulated awareness prompts.',
    outcome: 'Helps learners practice recognizing suspicious links safely.',
    tools: ['Python (Flask)', 'JavaScript', 'Supabase'],
    image: 'smirk.jpg',
    imageAlt: 'Smirk dashboard',
  },
  {
    id: 'cyvia',
    title: 'CYVIA',
    category: 'AI in Security',
    status: 'In Progress',
    year: '2026',
    role: 'Builder',
    summary: 'Human-risk copilot supporting security workflows.',
    problem: 'Alert fatigue weakens human judgment during triage.',
    approach: 'Designing AI-assisted guidance that keeps people in control.',
    outcome: 'Currently in active architecture and prototyping.',
    tools: ['TypeScript', 'Python (Flask)', 'Supabase'],
    image: 'cyvia.jpg',
    imageAlt: 'CYVIA concept',
  },
];

test('filterProjects returns all projects when filter is All and query is empty', () => {
  assert.equal(filterProjects(sampleProjects, 'All', '').length, 2);
});

test('filterProjects filters by build status accurately', () => {
  const built = filterProjects(sampleProjects, 'Built', '');
  assert.equal(built.length, 1);
  assert.equal(built[0].id, 'smirk');

  const inProgress = filterProjects(sampleProjects, 'In Progress', '');
  assert.equal(inProgress.length, 1);
  assert.equal(inProgress[0].id, 'cyvia');
});

test('filterProjects matches query across title, category, and tools case-insensitively', () => {
  assert.equal(filterProjects(sampleProjects, 'All', 'copilot').length, 1);
  assert.equal(filterProjects(sampleProjects, 'All', 'FLASK').length, 2);
  assert.equal(filterProjects(sampleProjects, 'In Progress', 'phishing').length, 0);
});

test('getAdjacentProject wraps forward and backward', () => {
  assert.equal(getAdjacentProject(sampleProjects, 'smirk', 'next')?.id, 'cyvia');
  assert.equal(getAdjacentProject(sampleProjects, 'cyvia', 'next')?.id, 'smirk');
  assert.equal(getAdjacentProject(sampleProjects, 'smirk', 'prev')?.id, 'cyvia');
  assert.equal(getAdjacentProject([], 'smirk', 'next'), null);
});

test('validateContactForm catches invalid fields and approves valid messages', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid',
    scope: 'Internship',
    message: 'Hi',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Tunde Adeyemi',
    email: 'tunde@company.example',
    scope: 'Internship',
    message: 'We would love to discuss a cybersecurity internship opportunity.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('buildMailtoHref encodes recipient and message cleanly without plus signs', () => {
  const href = buildMailtoHref('enitancornelius@gmail.com', {
    name: 'Tunde Adeyemi',
    email: 'tunde@company.example',
    scope: 'Collaboration',
    message: 'Interested in collaborating on Smirk phishing awareness checks.',
  });
  assert.ok(href.startsWith('mailto:enitancornelius@gmail.com?'));
  assert.ok(href.includes('Tunde%20Adeyemi'));
  assert.ok(!href.includes('+'));
});
