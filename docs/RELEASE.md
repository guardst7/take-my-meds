# Release process

GitHub Actions on `main` builds `dist/`, copies it to the Pages artifact, and deploys. Expected URL: `https://guardst7.github.io/take-my-meds/`. Release ID comes from package version. Increment version for update testing; complete app caches are keyed by release. Verify Actions and the deployed URL before claiming deployment. Keep license in published distribution, outside service-worker cache/hash. Do not remove user data as part of an update.
