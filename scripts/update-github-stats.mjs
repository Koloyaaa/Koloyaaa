import { mkdir, writeFile, readFile } from 'node:fs/promises';
import vm from 'node:vm';

const api = process.env.GITHUB_API_URL || 'https://api.github.com';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Koloyaaa-CV-stats' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
async function get(path) {
  const response = await fetch(api + path, { headers, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${path}: GitHub returned ${response.status}`);
  return response.status === 204 ? [] : response.json();
}

try {
const owned = [];
for (let page = 1; page <= 10; page++) {
  const repos = await get(`/users/Koloyaaa/repos?type=owner&per_page=100&sort=updated&page=${page}`);
  owned.push(...repos);
  if (repos.length < 100) break;
}
const personal = owned.filter(repo => !repo.fork);
let stars = personal.reduce((sum, repo) => sum + repo.stargazers_count, 0);
const ownedNames = new Set(owned.map(repo => repo.full_name.toLowerCase()));
const candidates = new Map();
function add(repo) {
  const name = repo?.full_name || repo?.name;
  if (name?.includes('/') && !ownedNames.has(name.toLowerCase())) candidates.set(name.toLowerCase(), repo);
}
for (let page = 1; page <= 10; page++) {
  const result = await get(`/search/commits?q=author:Koloyaaa&per_page=100&page=${page}`);
  if (result.incomplete_results) throw new Error('GitHub commit search returned incomplete results');
  result.items.forEach(item => add(item.repository));
  if (result.items.length < 100 || page * 100 >= result.total_count) break;
}
const events = await get('/users/Koloyaaa/events/public?per_page=100');
events.forEach(event => {
  if (event.type === 'PushEvent' || (event.type === 'PullRequestEvent' && event.payload?.action === 'closed' && event.payload.pull_request?.merged)) add(event.repo);
});
const queue = [...candidates.values()];
async function worker() {
  while (queue.length) {
    const candidate = queue.shift();
    const name = candidate.full_name || candidate.name;
    let confirmed = false;
    for (let page = 1; ; page++) {
      const contributors = await get(`/repos/${name}/contributors?per_page=100&page=${page}`);
      if (contributors.some(user => user.login?.toLowerCase() === 'koloyaaa')) { confirmed = true; break; }
      if (contributors.length < 100) break;
    }
    if (confirmed) {
      const repo = Number.isFinite(candidate.stargazers_count) ? candidate : await get(`/repos/${name}`);
      stars += repo.stargazers_count;
    }
  }
}
await Promise.all(Array.from({ length: Math.min(4, queue.length) }, worker));
await mkdir('assets', { recursive: true });
await writeFile('assets/github-stats.json', JSON.stringify({ stars, repos: personal.length, updatedAt: Date.now() }, null, 2) + '\n');
console.log(`Updated stats: ${stars} stars, ${personal.length} repositories`);
} catch (error) {
  console.warn('Keeping previous overall statistics:', error.message);
}
const source = await readFile('js/open-source-projects.js', 'utf8');
const projects = vm.runInNewContext(source + '\n;OPEN_SOURCE_PROJECTS');
const previous = await readFile('assets/github-repositories.json', 'utf8').then(JSON.parse).catch(() => ({}));
for (const project of projects) {
  const saved = previous[project.name] || { stars: project.stars, forks: project.forks };
  try {
    const repo = await get('/repos/' + project.name);
    if (!Number.isFinite(repo.stargazers_count) || !Number.isFinite(repo.forks_count)) throw new Error('Invalid repository statistics');
    saved.stars = repo.stargazers_count;
    saved.forks = repo.forks_count;
  } catch (error) {
    console.warn('Keeping previous repository data for', project.name, error.message);
  }
  saved.pullRequests ||= {};
  for (const pr of project.pullRequests || []) {
    try {
      const data = await get('/repos/' + project.name + '/pulls/' + pr.number);
      if (!Number.isFinite(data.additions) || !Number.isFinite(data.deletions)) throw new Error('Invalid PR statistics');
      saved.pullRequests[pr.number] = { additions: data.additions, deletions: data.deletions };
    } catch (error) {
      console.warn('Keeping previous PR data for', project.name, pr.number, error.message);
    }
  }
  previous[project.name] = saved;
}
await writeFile('assets/github-repositories.json', JSON.stringify(previous, null, 2) + '\n');
