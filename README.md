<!--
  GitHub profile README (shown at the top of github.com/LukastGeorge), written as one CI run:
  every step in the banner is a claim, and the "Jobs and evidence" table links each one to its proof.
  - assets/*.svg are generated from profile.config.json by `node scripts/build-profile.mjs`, which also writes the
    ?v= hash on each asset URL, so GitHub's image cache fetches a file again exactly when it changes.
    Edit the config, not the SVGs.
  - Stats cards: rebuilt nightly by .github/workflows/profile.yml and published to the `output` branch.
  - <picture> picks the dark or light version to match the viewer's GitHub theme, and the narrow version on phones.
  Keep the numbers in sync with the project READMEs and the resume.
-->

<div align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/run-dark-narrow.svg?v=b7e428624b" />
    <source media="(max-width: 600px)" srcset="assets/run-light-narrow.svg?v=4907ad92aa" />
    <source media="(prefers-color-scheme: dark)" srcset="assets/run-dark.svg?v=30255aeb6a" />
    <img src="assets/run-light.svg?v=a9d47f87f0" width="100%" alt="Nguyễn Duy Trường, Backend Java and DevOps/DevSecOps, Ho Chi Minh City, drawn as a CI run. checkout: Software Engineering at Gia Dinh University, 2024 to 2028. build: ShiftGrab and GuardGate. test: 277 tests, 97% backend line coverage gated in CI. load-test: 1,000 users race for 50 slots, 0 overbooked. scan: Semgrep, Gitleaks, Trivy and OWASP ZAP gate the build. sign: cosign keyless, SBOM attested, deploy by digest. deploy: waiting for approval, your internship offer." />
  </picture>

[Portfolio](https://lukastgeorge.github.io) · [Resume (PDF)](https://lukastgeorge.github.io/cv/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/truong-nguyen-8101703b9/)

</div>

## ✅ Jobs and evidence

<!-- Every step of the run above, with the place where anyone can check it. -->
| Step | Result | Evidence |
|---|---|---|
| `checkout` | ✅ Software Engineering, Gia Dinh University, 2024–2028 | [Resume (PDF)](https://lukastgeorge.github.io/cv/resume.pdf) |
| `build` | ✅ Two Spring Boot services, designed before coded | [ShiftGrab](https://github.com/LukastGeorge/shiftgrab) · [GuardGate](https://github.com/LukastGeorge/guardgate) · [ADRs](https://github.com/LukastGeorge/shiftgrab/tree/main/docs/adr) |
| `test` | ✅ 277 tests, 97% backend line coverage gated in CI | [ShiftGrab backend CI](https://github.com/LukastGeorge/shiftgrab/actions/workflows/ci-backend.yml) |
| `load‑test` | ✅ 1,000 users, 50 slots, 0 overbooked; 503 errors 138 → 0 | [k6 flash-sale report](https://github.com/LukastGeorge/shiftgrab/blob/main/load-tests/results/02-tuning.md) |
| `scan` | ✅ Semgrep, Gitleaks, Trivy and OWASP ZAP fail the build | [GuardGate pipeline](https://github.com/LukastGeorge/guardgate#cicd-pipeline) · [OWASP Top 10 mapping](https://github.com/LukastGeorge/guardgate#owasp-top-10-2021-mapping) |
| `sign` | ✅ Images signed keyless with cosign, SBOM attested, staging deploys the verified digest | [GuardGate SECURITY.md](https://github.com/LukastGeorge/guardgate/blob/main/SECURITY.md) |
| `deploy` | ⏳ Waiting for approval: a Backend Java or DevOps/DevSecOps internship | [Approve the deploy job ↓](#-approve-the-deploy-job) |

## 📜 Logs

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/about-dark-narrow.svg?v=17894bbf3e" />
    <source media="(max-width: 600px)" srcset="assets/about-light-narrow.svg?v=4feb62b544" />
    <source media="(prefers-color-scheme: dark)" srcset="assets/about-dark.svg?v=80c665a3a4" />
    <img src="assets/about-light.svg?v=241f136a43" width="100%" alt="Software Engineering student at Gia Dinh University (2024 to 2028). Focus: Backend Java (Spring Boot), DevOps and DevSecOps. Looking for a Backend Java or DevOps/DevSecOps internship in Ho Chi Minh City. Principles: decide on paper first, measure before changing, prove every claim. Portfolio: lukastgeorge.github.io" />
  </picture>
</p>

## 📦 Artifacts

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

## 🧰 Toolchain

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/stack-dark-narrow.svg?v=e462bc1f6b" />
    <source media="(max-width: 600px)" srcset="assets/stack-light-narrow.svg?v=4bb5efacf0" />
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg?v=be0561283c" />
    <img src="assets/stack-light.svg?v=ef8b40f734" width="100%" alt="Backend: Java, Spring Boot, Spring Security, Spring Cloud Gateway, Spring Data JPA, REST, WebSocket. Data: PostgreSQL, Redis, Flyway. Security: OAuth2 and OIDC, JWT, Keycloak, OWASP Top 10. DevOps: Docker, Kubernetes, Helm, Nginx, GitHub Actions, Linux. DevSecOps: Semgrep, CodeQL, Gitleaks, Trivy, OWASP ZAP, cosign, SBOM. Testing: JUnit 5, Testcontainers, Playwright, k6, Prometheus, Grafana." />
  </picture>
</p>

<p align="center"><sub>Logos: <a href="https://simpleicons.org">Simple Icons</a> (CC0), trademarks of their owners.</sub></p>

## 📊 Metrics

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

## 🚦 Approve the deploy job

Hiring for a **Backend Java** or **DevOps / DevSecOps** internship? This job is waiting for you.

<p align="center">
  <!-- Professional to personal: LinkedIn, portfolio, email and resume first, social accounts after. X is logo-only because its logo is already the letter. -->
  <a href="https://www.linkedin.com/in/duy-truong-nguyen-8101703b9/" title="LinkedIn: in/duy-truong-nguyen-8101703b9"><img src="https://img.shields.io/badge/LinkedIn-1e3a8a?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTIwLjQ1IDIwLjQ1aC0zLjU2di01LjU3YzAtMS4zMy0uMDItMy4wNC0xLjg1LTMuMDQtMS44NSAwLTIuMTQgMS40NS0yLjE0IDIuOTR2NS42N0g5LjM1VjloMy40MXYxLjU2aC4wNWMuNDgtLjkgMS42NC0xLjg1IDMuMzctMS44NSAzLjYgMCA0LjI3IDIuMzcgNC4yNyA1LjQ2djYuMjh6TTUuMzQgNy40M2EyLjA2IDIuMDYgMCAxIDEgMC00LjEzIDIuMDYgMi4wNiAwIDAgMSAwIDQuMTN6TTcuMTIgMjAuNDVIMy41NlY5aDMuNTZ2MTEuNDV6TTIyLjIyIDBIMS43N0MuNzkgMCAwIC43NyAwIDEuNzN2MjAuNTRDMCAyMy4yMy43OSAyNCAxLjc3IDI0aDIwLjQ1Yy45OCAwIDEuNzgtLjc3IDEuNzgtMS43M1YxLjczQzI0IC43NyAyMy4yIDAgMjIuMjIgMHoiLz48L3N2Zz4=" alt="LinkedIn" /></a>
  <a href="https://lukastgeorge.github.io" title="Portfolio: lukastgeorge.github.io"><img src="https://img.shields.io/badge/Portfolio-1e3a8a?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:truongnguyen150706@gmail.com" title="truongnguyen150706@gmail.com"><img src="https://img.shields.io/badge/Email-1e3a8a?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="https://lukastgeorge.github.io/cv/resume.pdf" title="Resume (PDF)"><img src="https://img.shields.io/badge/Resume-1e3a8a?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Resume (PDF)" /></a>
  <a href="https://x.com/T0zoudz" title="X: @T0zoudz"><img src="https://img.shields.io/badge/--1e3a8a?style=for-the-badge&logo=x&logoColor=white" alt="X" /></a>
  <a href="https://t.me/Nguyen_Duy_Truong" title="Telegram: @Nguyen_Duy_Truong"><img src="https://img.shields.io/badge/Telegram-1e3a8a?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
</p>

<div align="center">
  <br />
  <sub>Thanks for stopping by.</sub>
  <br /><br />
  <img src="https://komarev.com/ghpvc/?username=LukastGeorge&label=Profile%20views&color=1e3a8a&style=flat-square" alt="Profile views" />
</div>
