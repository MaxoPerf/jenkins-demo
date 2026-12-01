# Jenkins demo

Performance gate for Jenkins builds using the `maxoperf` shared library
([MaxoPerf/jenkins-library](https://github.com/MaxoPerf/jenkins-library)).

- [`Jenkinsfile`](Jenkinsfile) — runs the test kept in git with `maxoperfRun` and fails the build on a breached criterion
- [`.maxoperf/tests/smoke.yml`](.maxoperf/tests/smoke.yml) — k6 smoke test against the MaxoPerf marketing site
- Branches: `demo/success` (green build) and `demo/failure` (red build)
