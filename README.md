<!--
  GitHub profile README (shown at the top of github.com/LukastGeorge).
  - assets/*.svg are generated from profile.config.json by `node scripts/build-profile.mjs`, which also writes the
    ?v= hash on each asset URL, so GitHub's image cache fetches a file again exactly when it changes.
    Edit the config, not the SVGs.
  - Stats cards: rebuilt nightly by .github/workflows/profile.yml and published to the `output` branch.
  - <picture> picks the dark or light version to match the viewer's GitHub theme, and the narrow version on phones.
  Keep the numbers in sync with the project READMEs and the resume.
-->

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg?v=943e5d6386" />
    <img src="assets/header-light.svg?v=a9fd7356a5" width="100%" alt="Nguyễn Duy Trường: Backend Java &amp; DevSecOps, Ho Chi Minh City. Builds backend services that stay correct under contention and pipelines that fail the build." />
  </picture>

[Portfolio](https://lukastgeorge.github.io) · [Resume (PDF)](https://lukastgeorge.github.io/cv/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/truong-nguyen-8101703b9/)

</div>

## 👨‍💻 About me

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/about-dark-narrow.svg?v=1ce30b5f2d" />
    <source media="(max-width: 600px)" srcset="assets/about-light-narrow.svg?v=5288faaac9" />
    <source media="(prefers-color-scheme: dark)" srcset="assets/about-dark.svg?v=0b264cdc18" />
    <img src="assets/about-light.svg?v=e51c4baa25" width="100%" alt="Software Engineering student at Gia Dinh University (2024 to 2028). Focus: Backend Java (Spring Boot), DevOps and DevSecOps. Looking for a Backend Java or DevSecOps internship in Ho Chi Minh City. Principles: decide on paper first, measure before changing, prove every claim. Portfolio: lukastgeorge.github.io" />
  </picture>
</p>

## 🚀 Featured projects

<!-- Text, not images: a table of text wraps on a phone, a table of images shrinks to nothing. -->
<table>
  <tr>
    <th align="left">Project</th>
    <th align="left">What it shows</th>
  </tr>
  <tr>
    <td><a href="https://github.com/LukastGeorge/shiftgrab"><b>ShiftGrab</b></a><br><sub>Java 21 · Spring Boot 4 · PostgreSQL · Redis · Keycloak · Docker</sub></td>
    <td>
      Shift claiming as a flash sale: <b>1,000 users race for 50 slots, zero overbooking</b>, on two instances.<br>
      Three layers against overbooking (Redis lock, conditional <code>UPDATE</code>, database constraints);
      <b>503 errors 138 → 0</b> after measured tuning; <b>277 tests</b>, 97% backend coverage gated in CI.
    </td>
  </tr>
  <tr>
    <td><a href="https://github.com/LukastGeorge/guardgate"><b>GuardGate</b></a><br><sub>Java 21 · Spring Cloud Gateway · Redis · Kubernetes · Helm</sub></td>
    <td>
      API gateway and auth service, <b>secure by default</b>: JWT (RS256) with refresh-token
      <b>reuse detection</b>, brute-force lockout, spoof-proof rate limits.<br>
      A pipeline that <b>fails the build</b> on Semgrep, Gitleaks, Trivy and ZAP, then <b>signs images with cosign</b>
      and deploys exactly the verified digest to Kubernetes.
    </td>
  </tr>
</table>

## 🛠️ Tech stack

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/stack-dark-narrow.svg?v=1297904359" />
    <source media="(max-width: 600px)" srcset="assets/stack-light-narrow.svg?v=431770bf28" />
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg?v=1051f81287" />
    <img src="assets/stack-light.svg?v=eaf1ec964a" width="100%" alt="Backend: Java, Spring Boot, Spring Security, Spring Cloud Gateway, Spring Data JPA, REST, WebSocket. Data: PostgreSQL, Redis, Flyway. Security: OAuth2 and OIDC, JWT, Keycloak, OWASP Top 10. DevOps: Docker, Kubernetes, Helm, Nginx, GitHub Actions, Linux. DevSecOps: Semgrep, CodeQL, Gitleaks, Trivy, OWASP ZAP, cosign, SBOM. Testing: JUnit 5, Testcontainers, Playwright, k6, Prometheus, Grafana." />
  </picture>
</p>

## 📊 GitHub stats

<!--
  Cards are rebuilt every night by .github/workflows/profile.yml and published to the `output` branch.
  <picture> serves the dark or light version to match the viewer's GitHub theme.
-->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/stats-dark.svg" />
    <img src="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/stats-light.svg" height="165" align="top" alt="GitHub stats: stars, commits, pull requests, issues and rank" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/langs-dark.svg" />
    <img src="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/langs-light.svg" height="165" align="top" alt="Most used languages" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/snake-dark.svg" />
    <img src="https://raw.githubusercontent.com/LukastGeorge/LukastGeorge/output/snake-light.svg" width="100%" alt="Contribution graph being eaten by a snake" />
  </picture>
</p>

## 📫 Connect

<p align="center">
  <a href="https://lukastgeorge.github.io"><img src="https://img.shields.io/badge/Portfolio-1e3a8a?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/truong-nguyen-8101703b9/"><img src="https://img.shields.io/badge/LinkedIn-1e3a8a?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjE0IDEuNDUtMi4xNCAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+" alt="LinkedIn" /></a>
  <a href="mailto:truongnguyen150706@gmail.com"><img src="https://img.shields.io/badge/Email-1e3a8a?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="https://lukastgeorge.github.io/cv/resume.pdf"><img src="https://img.shields.io/badge/Resume-1e3a8a?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Resume (PDF)" /></a>
</p>
