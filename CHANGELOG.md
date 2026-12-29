# Changelog

## [1.222.1](https://github.com/cds-snc/ai-answers/compare/v1.222.0...v1.222.1) (2026-12-29)


### Bug Fixes

* bump vite to 8.3.8 for CVE-2026-140097 ([51813ee](https://github.com/cds-snc/ai-answers/commit/51813ee3236667cf414792b70c08d725f0a8b12a))
* bump vite to 8.3.8 for CVE-2026-140097 ([c17b9a0](https://github.com/cds-snc/ai-answers/commit/c17b9a0973ef34771e42ea7c7337214785b60ab1))

## [1.222.0](https://github.com/cds-snc/ai-answers/compare/v1.221.0...v1.222.0) (2026-12-24)


### Features

* add the canadalogin service profile - off by default ([195b42a](https://github.com/cds-snc/ai-answers/commit/195b42a77b4fcf48d447aacfb10c829ccf055e5b))
* add the canadalogin service profile - off by default ([8c38c18](https://github.com/cds-snc/ai-answers/commit/8c38c1836142034d6675b967b93a29de6aae882d))
* add the canadalogin service profile, off by default ([add1041](https://github.com/cds-snc/ai-answers/commit/add1041215656cf8f8774adf350b02a70b28f766))
* client takes the turn cap from the server ([cec659e](https://github.com/cds-snc/ai-answers/commit/cec659ee65d96cd8a000e0f4434d76ec081d2376))
* client takes the turn cap from the server ([9b3ea4f](https://github.com/cds-snc/ai-answers/commit/9b3ea4f164096241a494bb9ba4a47bac219d5d9c))
* client takes the turn cap from the server ([6f0b279](https://github.com/cds-snc/ai-answers/commit/6f0b2797c9a8b9d296724fb3d1ce4110c2bcb2d3))
* make canadalogin profile eval-informed ([f14444e](https://github.com/cds-snc/ai-answers/commit/f14444e8d0c7e47f0d942dbef28bdfbebeb6d88c))


### Documentation

* add first canadalogin test findings to plan ([9788ee2](https://github.com/cds-snc/ai-answers/commit/9788ee243302db9bbc55ac9c7bc080a166ecbecc))
* add pre-launch fixes to canadalogin plan ([85e02b4](https://github.com/cds-snc/ai-answers/commit/85e02b486ee0f677af98d01b3dc1ebc388667326))
* plan ([9977fbd](https://github.com/cds-snc/ai-answers/commit/9977fbde6df7c9a824fad16443e1cbbd70787e6c))


### Miscellaneous Chores

* **deps:** pin mongoose 8.24.10 and bump connect-mongo to 6 ([053d72c](https://github.com/cds-snc/ai-answers/commit/053d72cff32b0b12350f348d2ed9b70031ce0f80))
* mongoose 8.24.10 connect mongo 6 ([a99d010](https://github.com/cds-snc/ai-answers/commit/a99d01099438e00133abef99c775cd43e1106386))


### Code Refactoring

* group service profile settings ([371976b](https://github.com/cds-snc/ai-answers/commit/371976b85e3d7ab8c6a11bd7588cbbb3eae5edc2))

## [1.221.0](https://github.com/cds-snc/ai-answers/compare/v1.220.2...v1.221.0) (2026-12-17)


### Features

* add copy chat button ([17ec81d](https://github.com/cds-snc/ai-answers/commit/17ec81dd1bb5c10122e3d9d2e1cb52e8940389b3))


### Bug Fixes

* omit raw session IDs from error logs and duplicate-key reports ([a98b5dc](https://github.com/cds-snc/ai-answers/commit/a98b5dc3e59b68f43aa4247bb68b03fd4cd5d5da))
* omit session IDs from integrity error responses and Redis logs ([b6bcc3d](https://github.com/cds-snc/ai-answers/commit/b6bcc3de49521fbe3d1f24fb76570c272d154a26))
* return a 500 when withProtection checks throw ([5968625](https://github.com/cds-snc/ai-answers/commit/5968625af50fb7a764c115116f75b6f6bcb7cac0))

## [1.220.2](https://github.com/cds-snc/ai-answers/compare/v1.220.1...v1.220.2) (2026-12-15)


### Bug Fixes

* add more urls to DND scenario and fix a few in depts ([d01b789](https://github.com/cds-snc/ai-answers/commit/d01b789018b6d51a009774d2dcc55a21ad0ab481))
* catch dates in eval-informed additions ([50c2a9b](https://github.com/cds-snc/ai-answers/commit/50c2a9bef80924097929899f55b63ee69857fe8d))
* cra dates issues ([a9085b0](https://github.com/cds-snc/ai-answers/commit/a9085b07510cfc1f0feafe5e4a5cc789b1da56a9))
* update broken scenario URLs, NSERC names and the on-site presence rule, and CRA due dates. Tested in preview ([f3d95f7](https://github.com/cds-snc/ai-answers/commit/f3d95f7cb8fa324be7b3fff2a5bfc70d2ecd0d54))

## [1.220.1](https://github.com/cds-snc/ai-answers/compare/v1.220.0...v1.220.1) (2026-12-15)


### Bug Fixes

* stop the scenario URL check reporting live pages as broken ([2bcce7c](https://github.com/cds-snc/ai-answers/commit/2bcce7c3c3329eab756f598242603c6a43515d09))

## [1.220.0](https://github.com/cds-snc/ai-answers/compare/v1.219.0...v1.220.0) (2026-12-15)


### Features

* auto-recover after health check outages, one email per outage. ([#2121](https://github.com/cds-snc/ai-answers/issues/2121)) ([4ddb2dc](https://github.com/cds-snc/ai-answers/commit/4ddb2dc7c4519324e82991e34a2c8af83a6d6a9d))

## [1.219.0](https://github.com/cds-snc/ai-answers/compare/v1.218.3...v1.219.0) (2026-12-13)


### Features

* add a daily limit on canada.ca search requests ([a00e488](https://github.com/cds-snc/ai-answers/commit/a00e488109af55b2be0aa87f59d5f31dbc60c141))
* fail over between search providers and never answer without search ([6f021b0](https://github.com/cds-snc/ai-answers/commit/6f021b0eed60837c5173bd5618a0d2b35d81eeb5))
* fail over between search providers and never answer without search ([389a91e](https://github.com/cds-snc/ai-answers/commit/389a91e9720a882e04fad65ffd81b271489df413))


### Bug Fixes

* retry and clear input ([eebbd7e](https://github.com/cds-snc/ai-answers/commit/eebbd7ede9c60cd69861a7c35cc8b8ecdc5d8474))


### Documentation

* explain health check timing ([86d5227](https://github.com/cds-snc/ai-answers/commit/86d5227e01621bad0f54858ecea66d7198cf74fe))


### Miscellaneous Chores

* remove unused MetricsService.calculateMetrics ([a7aa5c4](https://github.com/cds-snc/ai-answers/commit/a7aa5c4a425a94cd5b7e14b238e4a9367ab3c8ab))


### Code Refactoring

* remove unused MetricsService.calculateMetrics ([a1abacc](https://github.com/cds-snc/ai-answers/commit/a1abacc362ed852cb6ebf258e591174ed9e675e9))

## [1.218.3](https://github.com/cds-snc/ai-answers/compare/v1.218.2...v1.218.3) (2026-12-09)


### Bug Fixes

* code review issues ([49820d6](https://github.com/cds-snc/ai-answers/commit/49820d67a868859f887a69cd72bbec930253ff37))
* missed a setting ([e59f54a](https://github.com/cds-snc/ai-answers/commit/e59f54a58ecb6e47bba44a76535c0cd175023f11))
* remove the huggingface optional cuda ([e6d984b](https://github.com/cds-snc/ai-answers/commit/e6d984b6e61433c2c4df6be0139878e70bbed2ec))
* skip passing language switches to shorten report. ([4d5e502](https://github.com/cds-snc/ai-answers/commit/4d5e5021ed22a54ed8121a091acd27588abc34ba))


### Miscellaneous Chores

* bump the cross-spawn override to 7.1.1 ([ea3068a](https://github.com/cds-snc/ai-answers/commit/ea3068a6246b8160826bd3bb0070efcd478b4f54))
* bump the cross-spawn override to 7.1.1 ([1a79b32](https://github.com/cds-snc/ai-answers/commit/1a79b32a814aede3f0b06ba28fb06349ccba7ca8))

## [1.218.2](https://github.com/cds-snc/ai-answers/compare/v1.218.1...v1.218.2) (2026-12-07)


### Bug Fixes

* never import sign-in secrets into the database (AIA-009) ([10a36bf](https://github.com/cds-snc/ai-answers/commit/10a36bf6105fdf09a1ef16268121285b3bdd2cab))
* never import sign-in secrets into the database (AIA-009) ([2af4805](https://github.com/cds-snc/ai-answers/commit/2af4805fd9a94577a5ce871ceea5dcdb8bc5576c))
* strip nested secret fields on import and test the schema lookup ([ea21a6e](https://github.com/cds-snc/ai-answers/commit/ea21a6eaff793297bd3cb9109462646eb0d8a107))


### Documentation

* record that the production origin lock is on ([7f8e064](https://github.com/cds-snc/ai-answers/commit/7f8e064d96df75702a8fcf7568eadbccdf95c166))
* record that the production origin lock is on ([a715905](https://github.com/cds-snc/ai-answers/commit/a71590565ff8f56d7ac1a1c5e433e4d06e04e42e))


### Miscellaneous Chores

* pin mongoose to 8.24.10 ([6b95b8c](https://github.com/cds-snc/ai-answers/commit/6b95b8cb2395fe4a006a91d449093bae9a266b57))

## [1.218.1](https://github.com/cds-snc/ai-answers/compare/v1.218.0...v1.218.1) (2026-12-04)


### Bug Fixes

* enforce the Akamai origin lock on the production load balancer (AIA-003) ([cf2aa89](https://github.com/cds-snc/ai-answers/commit/cf2aa89b40262a7df21ee2ddb1b322ed00e4c078))
* enforce the Akamai origin lock on the production load balancer (AIA-003) ([cae4619](https://github.com/cds-snc/ai-answers/commit/cae4619ed5bf37f5c85e72b6fa3af8a60f56a349))

## [1.218.0](https://github.com/cds-snc/ai-answers/compare/v1.217.0...v1.218.0) (2026-12-03)


### Features

* add "- Canada.ca" to public page titles ([e210385](https://github.com/cds-snc/ai-answers/commit/e210385d480ac5d0b4ae1e2a61a403ba4a4c1534))


### Bug Fixes

* cap anonymous chat runs site-wide (AIA-003) ([b16f16a](https://github.com/cds-snc/ai-answers/commit/b16f16a03623be3aaafcd334416c521daa6231a4))
* lock the load balancer to Akamai with a secret header ([75e85df](https://github.com/cds-snc/ai-answers/commit/75e85dffcc8e8ffda04a4b5e8630bdfa3dfb48ad))
* omit session rows from import skip examples ([a64ddf5](https://github.com/cds-snc/ai-answers/commit/a64ddf588f2d9df550743ab2a0a823a9ba35cea6))


### Miscellaneous Chores

* **deps:** bump http-proxy-middleware to 3.0.11 ([ca31d26](https://github.com/cds-snc/ai-answers/commit/ca31d2617c04f4ca45e9c5d06f0e9a5612e91132))
* **deps:** override js-yaml to 4.3.2 ([f4438b8](https://github.com/cds-snc/ai-answers/commit/f4438b88ccaf06c4750b345a9ae8b59dc1882a69))
* remove unreachable sessionstate import key ([7750eb3](https://github.com/cds-snc/ai-answers/commit/7750eb3d689e53dbe0389499d19f14ef9dd3afe1))

## [1.217.0](https://github.com/cds-snc/ai-answers/compare/v1.216.1...v1.217.0) (2026-12-03)


### Features

* add CAF Offer partner group for DND-MDN ([0c430e1](https://github.com/cds-snc/ai-answers/commit/0c430e16d92182f8054aa34269770510becc5c48))
* add CAF Offer partner group for DND-MDN ([040fb86](https://github.com/cds-snc/ai-answers/commit/040fb8673be691552bd59f14135fe3c40c184825))


### Bug Fixes

* let screen readers read Canada.ca in paragraphs as plain text ([621f619](https://github.com/cds-snc/ai-answers/commit/621f619f979dbcadb98f326a45324994a4128ba1))


### Documentation

* note that a label's aria-label needs aria-labelledby ([497f4dd](https://github.com/cds-snc/ai-answers/commit/497f4dd550b134e79d47077487d0194a4456e5d2))


### Miscellaneous Chores

* bump Node.js to 24.23.0 and npm to 11.21.3 ([b2739d9](https://github.com/cds-snc/ai-answers/commit/b2739d9ca2659312187dd46dcee8efc6c9c2fd40))
* bump Node.js to 24.23.0 and npm to 11.21.3 ([f1e6d9f](https://github.com/cds-snc/ai-answers/commit/f1e6d9fad4aaf52910a3e4156b43f4a6063d7b80))
* **deps:** bump react-router-dom to 7.18.7 ([c5964da](https://github.com/cds-snc/ai-answers/commit/c5964daf4a6f3c0889a0402fb212afe134b7fe43))
* **deps:** bump react-router-dom to 7.18.7 ([752bc43](https://github.com/cds-snc/ai-answers/commit/752bc43fbcabc2bac3075f3b9579c31efc625e10))
* **deps:** override brace-expansion to 5.0.13 ([384974d](https://github.com/cds-snc/ai-answers/commit/384974dc953611b38403e051cb1696d05860227b))
* **deps:** override brace-expansion to 5.0.13 ([73d8251](https://github.com/cds-snc/ai-answers/commit/73d8251002606b546556cc737e9a6e8c5f74de1b))
* **deps:** override minimatch to 11.0.10 ([d56bd80](https://github.com/cds-snc/ai-answers/commit/d56bd806fa0ac831e3ad550e7c69c03f273529ca))
* **deps:** override minimatch to 11.0.10 ([a1dac08](https://github.com/cds-snc/ai-answers/commit/a1dac085f442de4eb159c22c226754b04384e60a))
* **deps:** override tar to 8.0.5 ([d2997e4](https://github.com/cds-snc/ai-answers/commit/d2997e422e117d0a78cbcec6bb51b0e941ca22fd))
* **deps:** override tar to 8.0.5 ([17d7a1b](https://github.com/cds-snc/ai-answers/commit/17d7a1b68e5846d45a853d30546065bd496f5814))
* **deps:** override ws to 8.23.0 ([9775260](https://github.com/cds-snc/ai-answers/commit/97752606c0c9cebc069487a86909e88d450fe5ee))
* **deps:** override ws to 8.23.0 ([85e8e93](https://github.com/cds-snc/ai-answers/commit/85e8e93fa52aab719804e8e64604897be6ee91d0))
* **deps:** override zod to 4.6.7 ([b625d9e](https://github.com/cds-snc/ai-answers/commit/b625d9e7ff8556b1e561512dc1579c47de7bd9b8))
* **deps:** override zod to 4.6.7 ([cb15453](https://github.com/cds-snc/ai-answers/commit/cb1545310f8fcd385c81c55661126047ea0f36a5))

## [1.216.1](https://github.com/cds-snc/ai-answers/compare/v1.216.0...v1.216.1) (2026-12-02)


### Bug Fixes

* label the other evaluations list in the delete picker ([dabce89](https://github.com/cds-snc/ai-answers/commit/dabce89d7507d2a4ed581df1bb0c297a93987f80))
* show the citation link error between its hint and field ([ca27eb7](https://github.com/cds-snc/ai-answers/commit/ca27eb7e6823776fdf05b29d42cb8ff8b77847d5))
* show the expert evaluation summary as soon as it saves ([b193b6a](https://github.com/cds-snc/ai-answers/commit/b193b6a97781ba14b205b5659a6f867b83972865))
* show the referring URL error between its label and field ([6adba0e](https://github.com/cds-snc/ai-answers/commit/6adba0edd9d29e1dc46c4dff2563abb5dc08f636))
* tighten expert eval and chat delete rules; validate eval fields … ([500fe67](https://github.com/cds-snc/ai-answers/commit/500fe67b000fb9858fb8a422598ae59118301a50))


### Miscellaneous Chores

* **deps:** override cross-spawn to 7.1.0 ([5465bb2](https://github.com/cds-snc/ai-answers/commit/5465bb2db076efcb35d280d78d6cddd2e02c6b44))
* **deps:** override cross-spawn to 7.1.0 ([4843434](https://github.com/cds-snc/ai-answers/commit/48434348eb025ace8c00ab76649f5d50efbb04ff))
* **deps:** override sharp to 0.35.5 ([8ad319f](https://github.com/cds-snc/ai-answers/commit/8ad319f98645d4528fae85d4fb7fe186848c7fdc))
* **deps:** override sharp to 0.35.5 ([cc28aea](https://github.com/cds-snc/ai-answers/commit/cc28aea445034ea3447ee7182db0de047dfa1960))
* **deps:** upgrade Storybook to 8.6.19 ([09459f8](https://github.com/cds-snc/ai-answers/commit/09459f8bac8c7bf7d577e69910a99ff996e41d8a))
* **deps:** upgrade Storybook to 8.6.19 ([095af32](https://github.com/cds-snc/ai-answers/commit/095af3229ddbe1649eaaef065f5353be8de74f93))

## [1.216.0](https://github.com/cds-snc/ai-answers/compare/v1.215.1...v1.216.0) (2026-12-01)


### Features

* prevent display of not-gc url ([2392f63](https://github.com/cds-snc/ai-answers/commit/2392f63c687e368169d047727a279488f2048ce2))


### Bug Fixes

* minor ([5878231](https://github.com/cds-snc/ai-answers/commit/58782316119403ad40b35167ddaee41035d1849a))
* pass only allowlisted input fields to the graph ([ef419d7](https://github.com/cds-snc/ai-answers/commit/ef419d749d4be4511cff531897404e7fc9d924da))
* pass only allowlisted input fields to the graph ([a1707fc](https://github.com/cds-snc/ai-answers/commit/a1707fcb6956f6bccc965a5650b76ee1fb97d92f))


### Documentation

* document server turn cap and its accuracy rationale ([4ed7fb3](https://github.com/cds-snc/ai-answers/commit/4ed7fb373200fc05502bd7a6dca082018418fef7))
* state what the server turn cap refuses in the system card ([321d0f3](https://github.com/cds-snc/ai-answers/commit/321d0f3f30697d5d8fccd74c152e99a7601074d5))
* update agents.md ([b15f756](https://github.com/cds-snc/ai-answers/commit/b15f75644422716b5b9113cf479bf17b6efa8ed1))

## [1.215.1](https://github.com/cds-snc/ai-answers/compare/v1.215.0...v1.215.1) (2026-11-30)


### Bug Fixes

* fail closed when FP_PEPPER is unset (AIA-019) ([8181da5](https://github.com/cds-snc/ai-answers/commit/8181da556785e76c1a873274d749c6346fa2b524))

## [1.215.0](https://github.com/cds-snc/ai-answers/compare/v1.214.4...v1.215.0) (2026-11-30)


### Features

* API for editing expert evaluations ([29c6a59](https://github.com/cds-snc/ai-answers/commit/29c6a59e1ee022751eed1471c000e01a8869dcb9))
* edit expert evaluations from the review panel ([9b74633](https://github.com/cds-snc/ai-answers/commit/9b74633e19258db069780d9c19a12cf078419ff4))
* referring url blocking ([3142681](https://github.com/cds-snc/ai-answers/commit/31426812c4cc4688ab09768d781e928257182207))


### Bug Fixes

* count only filled sentence slots when scoring; note delete recovery relies on backups ([647d548](https://github.com/cds-snc/ai-answers/commit/647d548da52da19d5eeddeb077b5a515007f6fb3))
* provision FP_PEPPER in SSM, ECS and PR previews (AIA-019) ([ea9e68d](https://github.com/cds-snc/ai-answers/commit/ea9e68d3e90679795fcb82b4e9c74409a202daa5))
* provision FP_PEPPER in SSM, ECS and PR previews (AIA-019) ([0b22c03](https://github.com/cds-snc/ai-answers/commit/0b22c03a085d2d568eac5b30e159b2321cf77bea))
* skip blank sentence slots in the expert evaluation edit form ([291395b](https://github.com/cds-snc/ai-answers/commit/291395be07970e928fd431c1813e3b3ad0a3663c))
* store only site domain for rejected referrers ([a294ccb](https://github.com/cds-snc/ai-answers/commit/a294ccb4a47cbf5b716abb1bdfb827442d3e6a1c))


### Documentation

* update re refs ([0bfbf7e](https://github.com/cds-snc/ai-answers/commit/0bfbf7eac18d99e6f19f14779acd227e0b0d4c6f))

## [1.214.4](https://github.com/cds-snc/ai-answers/compare/v1.214.3...v1.214.4) (2026-11-26)


### Bug Fixes

* harden public feedback save races and inline save errors ([1eea5a2](https://github.com/cds-snc/ai-answers/commit/1eea5a2f6c5279b640fee0ead2641df80acb45cb))
* link public feedback with a conditional update ([64cd558](https://github.com/cds-snc/ai-answers/commit/64cd558bbb9787656e85f45bc20a85d0c4d1dcb7))
* record public feedback once, only for the chat session (AIA-023) ([73fb51b](https://github.com/cds-snc/ai-answers/commit/73fb51bf657367ef64bcc379669eb6f0c8a1d899))
* retry public feedback save when chat is not stored yet ([7908a33](https://github.com/cds-snc/ai-answers/commit/7908a33e45b40a4135405413c8f0e9f99c8ec258))
* store public feedback reason keys and recover dangling save pointers ([2ffa348](https://github.com/cds-snc/ai-answers/commit/2ffa348eb01719d14f6adbe063e6721c6c263c43))


### Documentation

* correct the batch-history and registry-name comments ([e315973](https://github.com/cds-snc/ai-answers/commit/e31597347bf36f5f1c5ad83688339fc4de9ae6de))


### Code Refactoring

* share the redact and translate nodes across all graphs (AIA-018) ([5a41ac5](https://github.com/cds-snc/ai-answers/commit/5a41ac54563a69154d3e7c3807e681d8ac53739f)), closes [#2056](https://github.com/cds-snc/ai-answers/issues/2056)
* share the redact and translate nodes across all graphs (AIA… ([35a8334](https://github.com/cds-snc/ai-answers/commit/35a833467c17f416bdfcb1780876943f44b9c49c))

## [1.214.3](https://github.com/cds-snc/ai-answers/compare/v1.214.2...v1.214.3) (2026-11-26)


### Bug Fixes

* AIA-015 take the user's role from the database on each request ([4e55281](https://github.com/cds-snc/ai-answers/commit/4e55281846cccfc4adece10820649167b0fd3112))
* allowlist the context agent's department and URL before they rea… ([fc1f8e0](https://github.com/cds-snc/ai-answers/commit/fc1f8e089ae557d49440650ffc029f7de409f29c))
* allowlist the context agent's department and URL before they reach the answer prompt ([e76cd15](https://github.com/cds-snc/ai-answers/commit/e76cd15809998977989c4245345274649f628ebc))
* load department scenarios from a static allowlist (AIA-017) ([4b2511a](https://github.com/cds-snc/ai-answers/commit/4b2511adb10441bc148bf4abb309ce376f4e32c2))
* load department scenarios from a static allowlist (AIA-017) ([2dd5250](https://github.com/cds-snc/ai-answers/commit/2dd52500837f173111f0580479484869c91e00cb))
* take the user's role from the database on each request, not the sign-in session ([f66f56a](https://github.com/cds-snc/ai-answers/commit/f66f56a2a4ee58ceb27ca9b878d6f7f9895efd7a))

## [1.214.2](https://github.com/cds-snc/ai-answers/compare/v1.214.1...v1.214.2) (2026-11-25)


### Bug Fixes

* AIA-021 prevent stored questions forging fields in eval-informed examples ([272f2d9](https://github.com/cds-snc/ai-answers/commit/272f2d9367d27bca8a4820d8756112fa920ed5ac))
* answer availability OPTIONS despite Cookie header ([f62bfb7](https://github.com/cds-snc/ai-answers/commit/f62bfb7bb291487caded4f9198cfcbf5472d697f))
* keep question text out of logs written before the post-translati… ([d17c51e](https://github.com/cds-snc/ai-answers/commit/d17c51e3fdd8af4e03e8d8596367f8678f479c4d))
* keep question text out of logs written before the post-translation guardrail (AIA-018 follow-up) ([eb5b1b5](https://github.com/cds-snc/ai-answers/commit/eb5b1b5306dfa46e916060aaf1c1abb758f5ac6a))
* log only metadata for language and encoding hard-blocks (AIA-018)) ([76d9931](https://github.com/cds-snc/ai-answers/commit/76d993152ee7285f8606721082d2a63be4f5f54d))
* log only metadata for language and encoding hard-blocks (AIA-018)) ([2e07dce](https://github.com/cds-snc/ai-answers/commit/2e07dcefd96103521bcf333f69b8f0e09d2e92d7))
* narrow the description ([ae61508](https://github.com/cds-snc/ai-answers/commit/ae615087bbc34eb8c0e008cbbb26c8ed9c13571c))
* prevent raw pii in console ([6933b98](https://github.com/cds-snc/ai-answers/commit/6933b98da4ad256c581f4be714a4e148f893a82f))
* prevent raw pii in console AIA-014 ([63d78fd](https://github.com/cds-snc/ai-answers/commit/63d78fd018849409e91601a69e7a6ee4232a3e7e))
* replace it with [removed] instead of an empty string, so the pieces can’t join back up ([53cd617](https://github.com/cds-snc/ai-answers/commit/53cd617e5306eae4b1f8e40dd7fb080ee113f37f))
* replace with removed ([53cd617](https://github.com/cds-snc/ai-answers/commit/53cd617e5306eae4b1f8e40dd7fb080ee113f37f))
* require chatId in the translation service and harden AIA-018 log tests ([fa5a3a3](https://github.com/cds-snc/ai-answers/commit/fa5a3a3ad7cc9c4508b36bedcf0d857c7696ff9d))
* restrict API CORS for credentialed requests (AIA-022) ([23c82c4](https://github.com/cds-snc/ai-answers/commit/23c82c4a961ac671b6c011910bbdb34be21965f1))
* skip wildcard CORS on chat-session-availability when cookies are sent ([a2301e8](https://github.com/cds-snc/ai-answers/commit/a2301e848b9022831d2952a41782d938957c84a4))
* vary every CORS response on Origin and accept availability HEAD ([9a036d9](https://github.com/cds-snc/ai-answers/commit/9a036d90eb33ad3299be5128343c2308fd90db8b))


### Miscellaneous Chores

* **deps:** bump the npm-security group across 1 directory with 2 updates ([aba5976](https://github.com/cds-snc/ai-answers/commit/aba59763ad4dd551154556ad9625b3751ffd6096))

## [1.214.1](https://github.com/cds-snc/ai-answers/compare/v1.214.0...v1.214.1) (2026-11-24)


### Bug Fixes

* catch db-check auth errors instead of unhandled rejections ([3c4a88c](https://github.com/cds-snc/ai-answers/commit/3c4a88c050c7f02bf28bbf9af1ab158ef55c3e5c))
* clarify rate-limit settings and document current limits ([0803d3e](https://github.com/cds-snc/ai-answers/commit/0803d3e814a469473f6627739444ea725f542952))
* log TLS verification failures from the fetch tools ([255165b](https://github.com/cds-snc/ai-answers/commit/255165b592a26d19359902155335a102ace1b3ac))
* neutralize formula-leading cells in CSV exports (AIA-020) ([4a4e9c0](https://github.com/cds-snc/ai-answers/commit/4a4e9c06144ab3691635f84cd4f6f5afaba3fbd0))
* neutralize formula-leading text in CSV exports ([f2c4215](https://github.com/cds-snc/ai-answers/commit/f2c42157d85aafcc2a142d3f60bf9c0744566f06))
* neutralize formula-like CSV cells that already start with an apostrophe ([7523db9](https://github.com/cds-snc/ai-answers/commit/7523db94f4400266055ab05dc842d400d7eece4f))
* restrict db-check to admins and remove client startup probe ([e9d791a](https://github.com/cds-snc/ai-answers/commit/e9d791ac484163dc9e104932f261157513bc614a))
* restrict db-check to admins and remove client startup probe (AIA-012) ([407684c](https://github.com/cds-snc/ai-answers/commit/407684cc7e2f3c71b6c78651063c9a2d35224483))
* strip formula prefixes when CSV exports are imported again ([cea21d8](https://github.com/cds-snc/ai-answers/commit/cea21d89f7cfbf9a9af5723c0200e1713fd8c46b))
* treat a leading line feed as a CSV formula ([cb36923](https://github.com/cds-snc/ai-answers/commit/cb36923e94517f6d147c74ad3c5628637179d9ca))
* verify TLS certificates on model-chosen fetches ([f90c9e5](https://github.com/cds-snc/ai-answers/commit/f90c9e5ca7d826dbe7c592deefc9f89a0b5314a8))


### Documentation

* clarify rate-limit settings and document current limits ([f60ac49](https://github.com/cds-snc/ai-answers/commit/f60ac49514edcad2ff40431f6ebaaea22b328a07))
* note certificate checks in system card; log more TLS error codes ([1f0d766](https://github.com/cds-snc/ai-answers/commit/1f0d766d5e384039926945f96c9e764a75b35853))

## [1.214.0](https://github.com/cds-snc/ai-answers/compare/v1.213.10...v1.214.0) (2026-11-23)


### Features

* move eval analysis to its own AI-assisted analysis page ([b0b05b7](https://github.com/cds-snc/ai-answers/commit/b0b05b704f9abbd2711d18c3f36138d12cd24a28))
* simplify eval analysis to a single run with capped AI input ([6959c02](https://github.com/cds-snc/ai-answers/commit/6959c02fca2caec0c8bd60355552a22e2b5fd849))


### Bug Fixes

* harden AIA-010 fetch guard (proxy bypass, port check, redirect loop, shared TLS context) ([dd83184](https://github.com/cds-snc/ai-answers/commit/dd8318410fb828e15bc7aabad1ec8f8489da125b))
* harden db-log GET query validation and register all HTTP methods ([a52c454](https://github.com/cds-snc/ai-answers/commit/a52c45406ceaf62e5df3ce083df91147b8449feb))
* limit non-GC department hosts and harden fetch path checks ([498e2b2](https://github.com/cds-snc/ai-answers/commit/498e2b20f7258c1347d8570faaf45fbfbd4576fb))
* move department list changes out of AIA-010 ([2e94d00](https://github.com/cds-snc/ai-answers/commit/2e94d002daa62207a708ad78fadb041cc48d2728))
* move past analysis section ([0a2549d](https://github.com/cds-snc/ai-answers/commit/0a2549d02b5390db4b791ca100fa91b5f8a37911))
* remove TLS into separate PR ([dfbc443](https://github.com/cds-snc/ai-answers/commit/dfbc443f118a945a99a3669f20fc76cd56b13808))
* restrict model-chosen fetches to GC hosts and public IPs (AIA-010) ([b37711b](https://github.com/cds-snc/ai-answers/commit/b37711b8291f554829aee0eb20a4f93a867a6caf))
* restrict model-chosen fetches to GC hosts and public IPs (AIA-010) ([064f569](https://github.com/cds-snc/ai-answers/commit/064f569e4eab0edbba02c3647e2eab9bd73942e7))
* script ([c87f497](https://github.com/cds-snc/ai-answers/commit/c87f497316b0efd2f734ef8808b66810dc79fe99))
* stop accepting client writes on the log endpoint ([f938b40](https://github.com/cds-snc/ai-answers/commit/f938b40a0ed34824fdd13181e59b0130f211a387))
* stop client writes on db-log and harden partner log reads (AIA-008) ([8f685a6](https://github.com/cds-snc/ai-answers/commit/8f685a635c9e51df65cab92795f7538e89bd6772))
* update department list URLs and regenerate search domain list ([0ca3b93](https://github.com/cds-snc/ai-answers/commit/0ca3b934b95c129faa5930e3507bc5be51fbdab3))
* update department list URLs and regenerate search domain list ([5c0d3cb](https://github.com/cds-snc/ai-answers/commit/5c0d3cb8d5f01451b6c086c91d8d5bc44daa3749))
* verify TLS on fetches and upgrade http redirect hops (AIA-010) ([643beaf](https://github.com/cds-snc/ai-answers/commit/643beafa1c2ead64b9b9a8a25f47c9af894b3328))


### Documentation

* note GitHub instruction-file exception in system card fetch claim ([3010b85](https://github.com/cds-snc/ai-answers/commit/3010b85da444fd742d6799c7c46e13b9ab7ba446))

## [1.213.10](https://github.com/cds-snc/ai-answers/compare/v1.213.9...v1.213.10) (2026-11-19)


### Bug Fixes

* restrict citation links to Government of Canada hosts (AIA-007) ([d7e084b](https://github.com/cds-snc/ai-answers/commit/d7e084b65e7fa80f0da8c6c058e607b14589af98))
* restrict citation links to Government of Canada hosts (AIA-007) ([9e51d05](https://github.com/cds-snc/ai-answers/commit/9e51d05f92eb1466bfd9117e115aff4512bcc39c))


### Code Refactoring

* share URL parsing between referring-url and citation checks ([ed9c4b5](https://github.com/cds-snc/ai-answers/commit/ed9c4b5d08f2cfe5e46e550909b9250cf8103b37))

## [1.213.9](https://github.com/cds-snc/ai-answers/compare/v1.213.8...v1.213.9) (2026-11-18)


### Bug Fixes

* design changes ([b431439](https://github.com/cds-snc/ai-answers/commit/b4314390dccaf62749590471eb61f6bf2cd8b04d))
* update department URLs and add 19 organizations ([fd5bfec](https://github.com/cds-snc/ai-answers/commit/fd5bfec6e8ba6f6cd61ff1566eeb5e508775d7f8))
* update department URLs and add 19 organizations ([9cfe655](https://github.com/cds-snc/ai-answers/commit/9cfe65512b208eb15dcf4b13d500b8fbdc96a9fc))

## [1.213.8](https://github.com/cds-snc/ai-answers/compare/v1.213.7...v1.213.8) (2026-11-18)


### Bug Fixes

* fail closed on a missing session secret (AIA-004) ([901985b](https://github.com/cds-snc/ai-answers/commit/901985b925ee21fbcd7c010f7b3cdd7f281bd2af))
* skip onnxruntime CUDA binary download in Docker builds ([f1f82d4](https://github.com/cds-snc/ai-answers/commit/f1f82d433cd9a6c4a3ed40f15ba6eeb03cd4c024))
* skip onnxruntime CUDA binary download in Docker builds ([3dbd32e](https://github.com/cds-snc/ai-answers/commit/3dbd32e88dc759277b4009bfec13430e28edd7f9))

## [1.213.7](https://github.com/cds-snc/ai-answers/compare/v1.213.6...v1.213.7) (2026-11-17)


### Bug Fixes

* fix:  ([8c8d585](https://github.com/cds-snc/ai-answers/commit/8c8d585eab935967c708e9aa5203f12bad3b0413))
* consume only verified conversation history; stop signing on the error path ([75eb1f2](https://github.com/cds-snc/ai-answers/commit/75eb1f24210cf4bd4ccfe85945df802c734e429c))
* consume only verified conversation history; stop signing on the error path ([f2ab5e4](https://github.com/cds-snc/ai-answers/commit/f2ab5e4867ef99b510dbb218c825c01077f16025))
* conversation-signature part2 ([2f9d918](https://github.com/cds-snc/ai-answers/commit/2f9d9180d76dfdebf4ceb3512eeb5bc03953419e))


### Documentation

* manual test plan ([bd50693](https://github.com/cds-snc/ai-answers/commit/bd50693b54b45dc00a6a719f80facf6adffde3c7))
* updates ([75eb1f2](https://github.com/cds-snc/ai-answers/commit/75eb1f24210cf4bd4ccfe85945df802c734e429c))
* updates ([f2ab5e4](https://github.com/cds-snc/ai-answers/commit/f2ab5e4867ef99b510dbb218c825c01077f16025))

## [1.213.6](https://github.com/cds-snc/ai-answers/compare/v1.213.5...v1.213.6) (2026-11-16)


### Bug Fixes

* address AIA-001 review feedback ([c786479](https://github.com/cds-snc/ai-answers/commit/c786479970bc9491fa00b6e12b5b415cf4ade863))
* enforce batch ownership on batch endpoints (AIA-001) ([df657d6](https://github.com/cds-snc/ai-answers/commit/df657d649126d0a8d5b8e01c8797580a10bc9ebe))
* experimental analysis page status messages and layout ([56bd71d](https://github.com/cds-snc/ai-answers/commit/56bd71ded51fdf48f871de05814f1626cfa4cd5d))

## [1.213.5](https://github.com/cds-snc/ai-answers/compare/v1.213.4...v1.213.5) (2026-11-16)


### Bug Fixes

* add button to remove duplicate embeddings. ([c3b8a18](https://github.com/cds-snc/ai-answers/commit/c3b8a189916c8eac678ff04a06b88b78784d6ce8))

## [1.213.4](https://github.com/cds-snc/ai-answers/compare/v1.213.3...v1.213.4) (2026-11-14)


### Bug Fixes

* AIA-009 part 2 ([839c6f4](https://github.com/cds-snc/ai-answers/commit/839c6f4a3d8861eac883436720304e925b72f532))
* AIA-009 part 2 ([acad38c](https://github.com/cds-snc/ai-answers/commit/acad38cdda393ff9aef7f5b82ff324adb8f61cf4))
* remove sessionstate ([c6a40b7](https://github.com/cds-snc/ai-answers/commit/c6a40b7ca9c63521ccf30a391376e50d640189c2))
* settings history wasn't showing ([eb2aace](https://github.com/cds-snc/ai-answers/commit/eb2aaceab54602acfd89484c10d1f908d0a0fd52))

## [1.213.3](https://github.com/cds-snc/ai-answers/compare/v1.213.2...v1.213.3) (2026-11-12)


### Bug Fixes

* code review ([aef99cf](https://github.com/cds-snc/ai-answers/commit/aef99cfbb8584a854ad755ccaa0e5434d994e4e5))
* **deps:** bump body-parser to 2.4.0 and qs to 6.17.1 in /server ([842595e](https://github.com/cds-snc/ai-answers/commit/842595e596eadb99f233d039a0f2218fd9807717))
* duplicate embeddings bugs ([6943fa8](https://github.com/cds-snc/ai-answers/commit/6943fa8483e6bb1b5ec94ac0f6a84d5b27dd5c08))

## [1.213.2](https://github.com/cds-snc/ai-answers/compare/v1.213.1...v1.213.2) (2026-11-12)


### Bug Fixes

* correct French about-page citation URL in CEO-BEC scenario ([b590bdb](https://github.com/cds-snc/ai-answers/commit/b590bdb5b6cc1fca78d819c021b1affe5645d096))
* correct French about-page citation URL in CEO-BEC scenario ([2259d9a](https://github.com/cds-snc/ai-answers/commit/2259d9a5b2c1e5e5e78c9784528170ec5f10c9e6))


### Miscellaneous Chores

* **deps:** bump mongoose, fast-xml-parser, @aws-sdk/xml-builder; gr… ([f3b8cc8](https://github.com/cds-snc/ai-answers/commit/f3b8cc81515f6822e1d817ababf9b4a674062b64))
* **deps:** bump mongoose, fast-xml-parser, @aws-sdk/xml-builder; group Dependabot security updates ([cb94134](https://github.com/cds-snc/ai-answers/commit/cb9413438b6200e6f0e6508bd7a54e5202b4eaf2))

## [1.213.1](https://github.com/cds-snc/ai-answers/compare/v1.213.0...v1.213.1) (2026-11-10)


### Bug Fixes

* final turn count bug ([23d5d35](https://github.com/cds-snc/ai-answers/commit/23d5d358dec2cb38070129ee4949d2ae567bc15e))
* send unassign question ID in the URL ([4537cf8](https://github.com/cds-snc/ai-answers/commit/4537cf8a7c7b322e05d366a7d8c16396ae887dfc))

## [1.213.0](https://github.com/cds-snc/ai-answers/compare/v1.212.1...v1.213.0) (2026-11-09)


### Features

* add dept to eval selection - preview testing ([a0c66f5](https://github.com/cds-snc/ai-answers/commit/a0c66f5953833d9f0fdc07eca2f1f3c7de7b05d6))
* add remove-remove-retired-field ([c96e176](https://github.com/cds-snc/ai-answers/commit/c96e176849f9eed2355f9b771b00694c8edcf861))


### Bug Fixes

* removal failure issue ([d189723](https://github.com/cds-snc/ai-answers/commit/d18972369f54f0e1161f255f0ef40b22577f65d9))


### Miscellaneous Chores

* **deps:** bump follow-redirects from 1.16.1 to 1.16.2 ([8b3e8f3](https://github.com/cds-snc/ai-answers/commit/8b3e8f3deec6828ce41c8764da4123adced5f18a))
* **deps:** bump qs and body-parser ([11bf54f](https://github.com/cds-snc/ai-answers/commit/11bf54fc7c32bc28c751a38a20b0077d6824ba84))
* **deps:** bump qs and body-parser ([f1e0e46](https://github.com/cds-snc/ai-answers/commit/f1e0e4658d95bc1eda95127fbd1437525697caf3))
* **deps:** bump undici from 7.30.0 to 7.30.2 ([40ee63b](https://github.com/cds-snc/ai-answers/commit/40ee63baf7ed64d3b896ec312a62ed5e1001c1fd))
* **deps:** bump undici from 7.30.0 to 7.30.2 ([a1905fd](https://github.com/cds-snc/ai-answers/commit/a1905fdf46289e88be97448c77e0a473f2660167))
* **deps:** bump zod and openai ([d6c0141](https://github.com/cds-snc/ai-answers/commit/d6c0141b0e75e3f771644e43ee0194365fd1e7ff))

## [1.212.1](https://github.com/cds-snc/ai-answers/compare/v1.212.0...v1.212.1) (2026-11-07)


### Bug Fixes

* budget in cra ([49af01b](https://github.com/cds-snc/ai-answers/commit/49af01b2cebf2b6f523139c2f72e13c7f4ad895a))
* cgeb topup ([e5f477b](https://github.com/cds-snc/ai-answers/commit/e5f477bbf53cba25fd1279fb1780c06bdd064c24))
* gac travel question still failing ([0303f6a](https://github.com/cds-snc/ai-answers/commit/0303f6a87cc556059a3f9acbf677377ff962dd31))
* prompt tweaks based on recent tests ([35afd9e](https://github.com/cds-snc/ai-answers/commit/35afd9eaf5afb8cb62fc93bc31095bcf332d93a5))
* reference current-date ([ad01d1d](https://github.com/cds-snc/ai-answers/commit/ad01d1d8c93035eff7316a0ee04301fd4f4310fc))
* stale comment ([bb73636](https://github.com/cds-snc/ai-answers/commit/bb73636f1c1b7d04af33958fe45c8cfab91eb78b))
* try again on CGEB ([cff58dc](https://github.com/cds-snc/ai-answers/commit/cff58dc5af2953b071af64a9c15e2dd722497155))
* try CGEB again ([0e90e66](https://github.com/cds-snc/ai-answers/commit/0e90e668a6cfae33210e8025ecd621dcc3fc9434))

## [1.212.0](https://github.com/cds-snc/ai-answers/compare/v1.211.1...v1.212.0) (2026-11-04)


### Features

* password reset refactor ([e81ceb7](https://github.com/cds-snc/ai-answers/commit/e81ceb70f3423b1841c7156450152530ef738180))
* password reset refactor - tested in preview ([9079ddb](https://github.com/cds-snc/ai-answers/commit/9079ddb5f61b3fcdcc851621694876fd740190f4))


### Bug Fixes

* announce reset errors after submit ([824b0cc](https://github.com/cds-snc/ai-answers/commit/824b0cc8ecbd08616556df77a379dbf4c9704bbd))
* per Jennifer review ([0dbb319](https://github.com/cds-snc/ai-answers/commit/0dbb319f224bbef625683512af2f459fce620cec))


### Code Refactoring

* use useRepeatableStatus on reset page ([b652b28](https://github.com/cds-snc/ai-answers/commit/b652b28e3fc039f3a184c694748a5d56b22b948c))

## [1.211.1](https://github.com/cds-snc/ai-answers/compare/v1.211.0...v1.211.1) (2026-10-29)


### Bug Fixes

* give password reset link 10 minutes and state lockout wait time ([7e26ed2](https://github.com/cds-snc/ai-answers/commit/7e26ed2ad8bbc5b4d32aa044b61eb12921059b36))
* give password reset link 10 minutes and state lockout wait time ([7ae689f](https://github.com/cds-snc/ai-answers/commit/7ae689fc53eec5ba27519e62405b0382136c0da2))


### Documentation

* add password reset token change to auth hardening plan ([ee1c6f4](https://github.com/cds-snc/ai-answers/commit/ee1c6f4bb21d3aaf02e6724b3824afede2512611))
* link reset comment to F6, retitle auth plan ([4dfaffb](https://github.com/cds-snc/ai-answers/commit/4dfaffb05bb4a26bafc0f27fb548401e572561ba))


### Styles

* adjust spacing on 2FA code screen ([53f4ffe](https://github.com/cds-snc/ai-answers/commit/53f4ffebce1ef04223f767538f8d58178d4566d8))
* use small checkbox for remember-device option ([ed4ed88](https://github.com/cds-snc/ai-answers/commit/ed4ed88b2b03da89d24e49d8a47f0e485510e43f))

## [1.211.0](https://github.com/cds-snc/ai-answers/compare/v1.210.2...v1.211.0) (2026-10-27)


### Features

* admin home notifications for assigned questions and accounts ([3fff6d8](https://github.com/cds-snc/ai-answers/commit/3fff6d8d6f488912b29914dbaf4c169a845cab79))
* admin home notifications for assigned questions and accounts ([4861274](https://github.com/cds-snc/ai-answers/commit/48612747c8be56b218cb14d325fd61ed4bdcc82e))


### Bug Fixes

* authenticate public ECR pulls in PR review build ([b19ba8d](https://github.com/cds-snc/ai-answers/commit/b19ba8d5ea60fdfe49f8855650b4ba784f3eb2d1))
* authenticate public ECR pulls in PR review build ([a39abd4](https://github.com/cds-snc/ai-answers/commit/a39abd41f400386a3512fa60274ef3ef292cf055))
* label pending filter when count fails to load ([19e2a5c](https://github.com/cds-snc/ai-answers/commit/19e2a5cf3c466a6cca4347a1ae9491513cb8d56b))
* search results and stage timeline fit review panels ([60dd385](https://github.com/cds-snc/ai-answers/commit/60dd385ab92ea7e175061ed121c018e530fa303e))
* search results and stage timeline fit review panels ([1ecb3c1](https://github.com/cds-snc/ai-answers/commit/1ecb3c15c53ffc70bce560fb67def97c390fc89c))
* server-side sign-up and password rules (auth hardening phase 2, … ([51a9057](https://github.com/cds-snc/ai-answers/commit/51a90579e097cb70081afe2c8f83ada6d9c34747))
* server-side sign-up and password rules (auth hardening phase 2, PR A) ([6e17a49](https://github.com/cds-snc/ai-answers/commit/6e17a4909bf9cbded12b800f9497635d013da8a0))


### Documentation

* update plan to reflect index rebuild ([416bf13](https://github.com/cds-snc/ai-answers/commit/416bf13a3686499f0724f26c65bb758b4985c1f1))

## [1.210.2](https://github.com/cds-snc/ai-answers/compare/v1.210.1...v1.210.2) (2026-10-23)


### Bug Fixes

* add lean for group ([2272cbc](https://github.com/cds-snc/ai-answers/commit/2272cbc30d1159fffb14c5df7506b5f87593a2ca))
* auth hardening browser ([50102ae](https://github.com/cds-snc/ai-answers/commit/50102ae5be7a701caed9e79e573b3226faf97e77))
* auth hardening browser ([5e6a63d](https://github.com/cds-snc/ai-answers/commit/5e6a63d65f9a60bb167cb98fdc2975b0619e1617))


### Miscellaneous Chores

* **deps-dev:** bump vite from 8.0.16 to 8.3.5 ([55f0842](https://github.com/cds-snc/ai-answers/commit/55f0842cc19ebd8771e6769bb2848bcaf35ae841))
* **deps-dev:** bump vite from 8.0.16 to 8.3.5 ([c4ce25f](https://github.com/cds-snc/ai-answers/commit/c4ce25f74910836b57a1f33f983b6271f5c83c74))
* **deps:** bump follow-redirects from 1.16.0 to 1.16.1 ([ed214b2](https://github.com/cds-snc/ai-answers/commit/ed214b259a7439ccf345851ecd41e38a37c9cb92))
* **deps:** bump follow-redirects from 1.16.0 to 1.16.1 ([b37565d](https://github.com/cds-snc/ai-answers/commit/b37565da1f9ee3e167e4f78fc67fbb15e07a3d09))
* **deps:** bump ip-address from 10.7.1 to 10.7.4 ([4379700](https://github.com/cds-snc/ai-answers/commit/4379700a7c1071a50dd7688387562c364af056d2))
* **deps:** bump ip-address from 10.7.1 to 10.7.4 ([6edebe3](https://github.com/cds-snc/ai-answers/commit/6edebe38a7fef61f47bf2fd1864645089ece261c))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 ([8c975ef](https://github.com/cds-snc/ai-answers/commit/8c975effc1c93ef7422d77285f1a727026b80adc))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 ([c56445a](https://github.com/cds-snc/ai-answers/commit/c56445a9e4c95f077f2952a937428f017ea0a291))

## [1.210.1](https://github.com/cds-snc/ai-answers/compare/v1.210.0...v1.210.1) (2026-10-22)


### Bug Fixes

* non-admins always run default workflow, model and search ([f7c788a](https://github.com/cds-snc/ai-answers/commit/f7c788a1fdf60e004a227b6f6660a85ed7c7efb5))
* non-admins always run default workflow, model and search ([76722d5](https://github.com/cds-snc/ai-answers/commit/76722d585164be6595133075362dfa0cb37c352f))
* partner batches run the settings saved on the batch ([054edc0](https://github.com/cds-snc/ai-answers/commit/054edc064b753c9a36615a8adeb83ef6ac6015f4))
* skip PR preview deploys for closed PRs ([6aa6a6d](https://github.com/cds-snc/ai-answers/commit/6aa6a6d4d9fa4f6604efd65377c75edfebdc0c41))
* skip PR preview deploys for closed PRs ([ee20cd9](https://github.com/cds-snc/ai-answers/commit/ee20cd9acc703a21225e801a62f5d4f8b98687c6))


### Documentation

* partners run chat defaults; batches run their saved settings ([e729be1](https://github.com/cds-snc/ai-answers/commit/e729be1dc8bba18f715502aa71448b4b7920835a))

## [1.210.0](https://github.com/cds-snc/ai-answers/compare/v1.209.2...v1.210.0) (2026-10-22)


### Features

* eval-informed answer rate and examples API ([b0bb20d](https://github.com/cds-snc/ai-answers/commit/b0bb20d5b0fcd3994bf62b8e5c7ebc0d61426e91))
* eval-informed answer rate on partner dashboard and metrics page ([30414f5](https://github.com/cds-snc/ai-answers/commit/30414f5af6ea3ba40fd484fe10c24148576d9c60))

## [1.209.2](https://github.com/cds-snc/ai-answers/compare/v1.209.1...v1.209.2) (2026-10-22)


### Bug Fixes

* bump Node.js to 24.22.1 for October 2026 security release ([9f15a6e](https://github.com/cds-snc/ai-answers/commit/9f15a6ed623ee5d04a2fc5f1c786181dc1d3a9fc))
* bump Node.js to 24.22.1 for October 2026 security release ([11f0bca](https://github.com/cds-snc/ai-answers/commit/11f0bcad574e9b34045a97db495dc311a73a9883))

## [1.209.1](https://github.com/cds-snc/ai-answers/compare/v1.209.0...v1.209.1) (2026-10-21)


### Bug Fixes

* add missing lang to GC DS header language link ([88c09e8](https://github.com/cds-snc/ai-answers/commit/88c09e866e41a19f97ec90529dffcf504ae197b2))
* auth hardening phase 1 ([964d1e2](https://github.com/cds-snc/ai-answers/commit/964d1e2929334d1f43496c45d49cf9465360ade1))
* better error messages ([c0dc5f3](https://github.com/cds-snc/ai-answers/commit/c0dc5f365fef24a01de154b9da8abc626d424251))
* code and accessibilty review ([7c6b04d](https://github.com/cds-snc/ai-answers/commit/7c6b04d7706fcc5c8e4a020459894ca19fbf914c))
* explain 2FA cooldown period ([b30cb19](https://github.com/cds-snc/ai-answers/commit/b30cb1983b8704dfa4de46681f807c020e990a57))
* jennifer findings ([5c54453](https://github.com/cds-snc/ai-answers/commit/5c54453b80386d5a04538d3b1f9f2374ea7bc0b8))
* login status messages use StatusMessage ([358c68b](https://github.com/cds-snc/ai-answers/commit/358c68beda6ccf5e25c9d2315a815440a48b73c3))
* make 2FA work on PR previews and drop per-IP auth limiter ([00ecb56](https://github.com/cds-snc/ai-answers/commit/00ecb5671083b42153e60b9372183f0e35e04d3b))
* mask ECR login password in workflow ([30ee3bc](https://github.com/cds-snc/ai-answers/commit/30ee3bca95fb4bd5c1b841f05b072549118ffb79))
* mask ECR login password in workflow ([b61d621](https://github.com/cds-snc/ai-answers/commit/b61d621edb34a3773b682e3cd002c2af95d8d68b))
* more auth cleanup ([b3a8e6f](https://github.com/cds-snc/ai-answers/commit/b3a8e6fe7fb50ca5c8470a8529376a8a52f3ee18))
* remove double enter fix ([a6d193a](https://github.com/cds-snc/ai-answers/commit/a6d193a557ffb2b36980d8aef77c12765f05dec5))
* resend code is a secondary button ([8e22f37](https://github.com/cds-snc/ai-answers/commit/8e22f3760e99034c9a0c7e296b6804fa38ff716f))
* set lang on language link once GC DS renders it ([0cf8e63](https://github.com/cds-snc/ai-answers/commit/0cf8e634eeefe36ff7654b999f3c63ece618f8fc))
* warn about lockout ([d124f2d](https://github.com/cds-snc/ai-answers/commit/d124f2d7174e4f2c9214746323c29b8f29b1164f))


### Documentation

* keep system card out of PR ([add960d](https://github.com/cds-snc/ai-answers/commit/add960dde70e3d492f7610449affafb026e9a0c5))
* remove reference to second submit ([8510b7e](https://github.com/cds-snc/ai-answers/commit/8510b7eaf0ec4b60d133e40eb2dd73e10e380470))
* update ([d5a5538](https://github.com/cds-snc/ai-answers/commit/d5a553813902def48943629f7020d8a0756d4056))
* updates ([bcbbe59](https://github.com/cds-snc/ai-answers/commit/bcbbe59223c9fa796b9104d1032bb9ff7ada1a58))
* updates ([784b9f3](https://github.com/cds-snc/ai-answers/commit/784b9f37168aaaf023026f0b656179cdca1d4c48))

## [1.209.0](https://github.com/cds-snc/ai-answers/compare/v1.208.1...v1.209.0) (2026-10-15)


### Features

* admin footer links to system card, after how-to guides ([b2e9ad9](https://github.com/cds-snc/ai-answers/commit/b2e9ad965877cddf5e83ac26074a934bdf2ee992))


### Bug Fixes

* finesse census ([87a7b3a](https://github.com/cds-snc/ai-answers/commit/87a7b3a665bc22d43aad9009afcaba5aa5b6707a))
* LAC issue and DTC ([e250935](https://github.com/cds-snc/ai-answers/commit/e250935f9839550a86783731eec2f5868f15aa36))
* LAC issue and DTC - tested in preview ([0510caf](https://github.com/cds-snc/ai-answers/commit/0510cafb6f88ff689e71d23539d581b8bc36a9fb))
* match metrics eval row labels to partner dashboard ([315a1e8](https://github.com/cds-snc/ai-answers/commit/315a1e8e7d47e5d7fb6f6add335b6daaf5fcc31a))


### Documentation

* passage retrieval plan ([89a5398](https://github.com/cds-snc/ai-answers/commit/89a53986292dc750d33aa4cd8e212196caa0a4e1))
* passage retrieval plan ([62c403f](https://github.com/cds-snc/ai-answers/commit/62c403fe54d5f0123de78fae46ea9aed55613d45))

## [1.208.1](https://github.com/cds-snc/ai-answers/compare/v1.208.0...v1.208.1) (2026-10-13)


### Documentation

* edits for auth ([28f1fc2](https://github.com/cds-snc/ai-answers/commit/28f1fc2bdcf4e91cc7b55074cc9545139f6742c7))
* edits for auth ([683fdc9](https://github.com/cds-snc/ai-answers/commit/683fdc99444f5e8d94eee7917dad1674f1e4cdba))
* remove bedrock ([df846f2](https://github.com/cds-snc/ai-answers/commit/df846f263b713150b06cb5ef8e7b453ba3ba4653))

## [1.208.0](https://github.com/cds-snc/ai-answers/compare/v1.207.0...v1.208.0) (2026-10-09)


### Features

* add in-app system card page built from SYSTEM_CARD.md ([bbc95ad](https://github.com/cds-snc/ai-answers/commit/bbc95ad6f5776dec3356cb70eba4636235a72a64))
* pick which expert evaluations to delete by chat ID ([7cf9010](https://github.com/cds-snc/ai-answers/commit/7cf90109a4fc16681cce71957c5637df9667c995))
* pick which expert evaluations to delete by chat ID ([937022b](https://github.com/cds-snc/ai-answers/commit/937022bac11ed504084a788c70d2c3807641fa41))
* send Sentinel logs through the forwarder hub instead of Cognito ([#1931](https://github.com/cds-snc/ai-answers/issues/1931)) ([d50200e](https://github.com/cds-snc/ai-answers/commit/d50200e19f0ed72afdf2c5fbd6f12f0782238d6c))
* system card page ([697242a](https://github.com/cds-snc/ai-answers/commit/697242af21f24473537d77db5a2fd618b5f14975))


### Bug Fixes

* system card review fixes and email link ([abcd3da](https://github.com/cds-snc/ai-answers/commit/abcd3da46afce34011a9b9c36e88334fa4d7178f))
* system card version block stacks on mobile; review text fixes ([784a2a9](https://github.com/cds-snc/ai-answers/commit/784a2a908ef0d9e4b19542af51da7ea6b96e0b16))


### Documentation

* breadcrumb contact ([092c5c9](https://github.com/cds-snc/ai-answers/commit/092c5c901bc9b938bdf571636f208373072674ce))
* contact email ([fa515d8](https://github.com/cds-snc/ai-answers/commit/fa515d839d50a7a1dce7806edb22ab9a80bf0f99))
* describe the system card as a public in-app page ([2724301](https://github.com/cds-snc/ai-answers/commit/2724301c184cc340f974147bb4acbbcc2c5bb419))
* describe the system card as a public in-app page ([53c77c6](https://github.com/cds-snc/ai-answers/commit/53c77c6c9cf6171cfa2bbf1f79f3b8b764818fb8))
* edit and cut ([e6bc92c](https://github.com/cds-snc/ai-answers/commit/e6bc92c8e513f9275b0e705f2a0b4ddac6265180))
* system card breadcrumb comment; FR apostrophe consistency ([bbb8169](https://github.com/cds-snc/ai-answers/commit/bbb8169877a1428f1450f8877b6fba2097ac34e1))
* system card style guide edits; heading and divider styling ([6e4fdc1](https://github.com/cds-snc/ai-answers/commit/6e4fdc136559c41093d4e8b5c03c9042ba25c3f6))


### Miscellaneous Chores

* remove unused Mermaid code from system card page ([7c55a40](https://github.com/cds-snc/ai-answers/commit/7c55a40b66da8db31fd9015d0c4e930d4ef6b7aa))
* remove unused system card language-line stripper ([edeb826](https://github.com/cds-snc/ai-answers/commit/edeb826b92debc453ee3fda3403cc67c1a88c932))

## [1.207.0](https://github.com/cds-snc/ai-answers/compare/v1.206.1...v1.207.0) (2026-10-06)


### Features

* enhance search cache controls with confirmation prompts and improved grouping in SettingsPage ([d92b16f](https://github.com/cds-snc/ai-answers/commit/d92b16fe1df8dafdb7c7224ace92bff3fff2ae18))
* update cache labels for clarity and reposition save controls in SettingsPage ([8dbee3b](https://github.com/cds-snc/ai-answers/commit/8dbee3b11346e651fe00b2d6c56271a21007c93d))


### Bug Fixes

* citation issue filter matches every answer with a citation problem ([d377221](https://github.com/cds-snc/ai-answers/commit/d377221a9f3a34d3db1de2ac75e8be38725f7c0b))
* citation issue filter matches every answer with a citation problem ([62f94c3](https://github.com/cds-snc/ai-answers/commit/62f94c348bdcbf281094048282051df01061771c))
* rank sentence scores above citation in eval categories ([d983847](https://github.com/cds-snc/ai-answers/commit/d98384750223ebb0eb71efd1b3d131ebc0d55c3a))
* rank sentence scores above citation in eval categories ([8d47251](https://github.com/cds-snc/ai-answers/commit/8d47251d04f9d8511353852fad95de9a802c5b6f))


### Documentation

* remove stale answer-error undercount TODO ([2871a0a](https://github.com/cds-snc/ai-answers/commit/2871a0a241f8f6816f7279496f4c8d69ace08e53))


### Styles

* align cache fieldsets, style legends, equal-width clear buttons ([e517eca](https://github.com/cds-snc/ai-answers/commit/e517ecacc9ce81732b7a0ac361733bbd0c2fc6cd))


### Miscellaneous Chores

* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 in /server ([62fb15a](https://github.com/cds-snc/ai-answers/commit/62fb15a5f4ba73e0a7beeb6fce87a2e5a686ff20))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 in /server ([fc1116e](https://github.com/cds-snc/ai-answers/commit/fc1116ec50c07988c5150ecbcc7d854a8f190440))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([4049b04](https://github.com/cds-snc/ai-answers/commit/4049b04eb70fc582e9376370a7f8d56dfd039ad0))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([13d19ae](https://github.com/cds-snc/ai-answers/commit/13d19ae98f2b999e2f97c72334c5808321fb7e7c))

## [1.206.1](https://github.com/cds-snc/ai-answers/compare/v1.206.0...v1.206.1) (2026-10-05)


### Bug Fixes

* close security hole by allowlisting public settings ([ad32cc9](https://github.com/cds-snc/ai-answers/commit/ad32cc9df9437889d5f29909e7e39644be092599))
* close security hole by allowlisting public settings ([e111c25](https://github.com/cds-snc/ai-answers/commit/e111c253bf61ffe88667ab2abda002efd0146089))
* close security hole by protecting metrics and requiring middleware ([0e8d7ed](https://github.com/cds-snc/ai-answers/commit/0e8d7ed643f7d159801c16a5c890db022a10fd64))
* close security hole by protecting metrics and requiring middleware ([0c189d8](https://github.com/cds-snc/ai-answers/commit/0c189d8330e44578d36ed3c1cc62e38c87007be2))
* remove system card links ([6ab3f5d](https://github.com/cds-snc/ai-answers/commit/6ab3f5dec6709b3b64ac380804abe2c11cf596f5))
* remove system card links ([ecbcf77](https://github.com/cds-snc/ai-answers/commit/ecbcf773126f0bf64979c981baaa9dbdfd8c8c4b))

## [1.206.0](https://github.com/cds-snc/ai-answers/compare/v1.205.0...v1.206.0) (2026-10-05)


### Features

* move the Sentinel forwarder to the Logs Ingestion API ([#1883](https://github.com/cds-snc/ai-answers/issues/1883)) ([72ab2b6](https://github.com/cds-snc/ai-answers/commit/72ab2b6804353618329dc0c4984ebea7c54feb97))


### Bug Fixes

* add announcedVia to focus rule ([24119a0](https://github.com/cds-snc/ai-answers/commit/24119a0df7d8336a0517cb276f600299d4dba5ed))
* as per coveo correctly formatter to enable art ([f51c652](https://github.com/cds-snc/ai-answers/commit/f51c65279c5dcc472c2ece9058453762f357bd2e))
* compact the vector page metadata lookup table ([65b69b7](https://github.com/cds-snc/ai-answers/commit/65b69b71cf3c0af5e3c0aff547f97e732937e592))
* compact the vector page metadata lookup table ([1c685b2](https://github.com/cds-snc/ai-answers/commit/1c685b2229b3e7ff553404c3abc2807509e425a9))
* connectivity page failure toggles and a11y fixes ([ce88413](https://github.com/cds-snc/ai-answers/commit/ce8841310464f75397358fb7847f2831215386df))
* connectivity page failure toggles and a11y fixes ([76e62b2](https://github.com/cds-snc/ai-answers/commit/76e62b2431f6ae31e29e2390810cf68d33ec02c7))
* coveo params and translation of inurl and site ([87ff77a](https://github.com/cds-snc/ai-answers/commit/87ff77ac4eadf6a1dfdf4e920998e7ee6ff2d440))
* coveo params and translation of inurl and site ([3a9a16b](https://github.com/cds-snc/ai-answers/commit/3a9a16b553108512f7f0282cca6e3bdea292b163))
* dim connectivity results while a re-run replaces them ([d190e23](https://github.com/cds-snc/ai-answers/commit/d190e23debb41fe80083f3c2adb1b44143fd7a40))
* eval admin page outcomes, date fields and metrics a11y ([71ae47b](https://github.com/cds-snc/ai-answers/commit/71ae47bb6709fa66760f6217b314346d57c2927a))
* focus the outcome message when a picked chat fails, cover more focus-loss in a11y skill ([631b8f7](https://github.com/cds-snc/ai-answers/commit/631b8f79a985454eb9b66cbedc3a1dcc360506f5))
* keep focus on pick chat fails, cover more focus-loss in a11y skill ([3464e6e](https://github.com/cds-snc/ai-answers/commit/3464e6e4650b76369a928e26b92627d503d64cc4))
* re-run the connectivity test when a failure toggle changes ([194549d](https://github.com/cds-snc/ai-answers/commit/194549d2032937051544835155a01fcfe3194e0c))
* re-run the connectivity test when a failure toggle changes ([2989744](https://github.com/cds-snc/ai-answers/commit/2989744473e45d5cfe31d19bbdad0910224431bb))
* rebuild indexes in background, announce result and failures ([f796b50](https://github.com/cds-snc/ai-answers/commit/f796b50eb09bc68881041bff602a8c57c4a4a9e1))
* rebuild indexes in background, announce result and failures a11y ([e3d16e4](https://github.com/cds-snc/ai-answers/commit/e3d16e40aa6a910f6c528b42e7ff0b717b20dfdd))
* return all 5 results ([d4ca38d](https://github.com/cds-snc/ai-answers/commit/d4ca38df71e814abb9327c28c97ff756d5ccba13))
* save button for chat evaluation options ([f268619](https://github.com/cds-snc/ai-answers/commit/f2686193681b82e516ea59bd6fdc409877b78484))
* save button for chat evaluation options ([6b5142e](https://github.com/cds-snc/ai-answers/commit/6b5142eb89136539919f057604c3730f1075a4ed))
* separate web page cache clear from section save ([cf2c05a](https://github.com/cds-snc/ai-answers/commit/cf2c05aa9e669abf2b86db1bf993a7e9f23c507c))
* separate web page cache clear from section save ([524ff9c](https://github.com/cds-snc/ai-answers/commit/524ff9c4fd4795da3ed8ed81b0dfe54cffa35ab9))
* show a picked chat that's suddenly gone as an error ([f204bf4](https://github.com/cds-snc/ai-answers/commit/f204bf486ee41ef47c81a166ddef47c48cd6ba23))
* vector page field styling, lists and chat ID lookups a11y ([aa3b304](https://github.com/cds-snc/ai-answers/commit/aa3b304d64e04fa96817b4720e3c408cc265a5ac))
* vector page field styling, lists, controls and chat ID lookups a11y ([d20fedb](https://github.com/cds-snc/ai-answers/commit/d20fedbe68eda587c17e835904b4457ad8f890a7))
* warn while chat options have unsaved choices ([c17a160](https://github.com/cds-snc/ai-answers/commit/c17a160e4a25d486727a5e5262fcc00b36e1a8c0))


### Documentation

* note StatusMessage announce={false} for page-load results ([4b3ce61](https://github.com/cds-snc/ai-answers/commit/4b3ce619c43e24e19db0f03b49208f754c8b0174))


### Styles

* import database as a primary button ([f90de5f](https://github.com/cds-snc/ai-answers/commit/f90de5f7248ffe7d0b6affdda4aff2c1b51b9081))


### Miscellaneous Chores

* **deps:** bump axios from 1.18.1 to 1.20.0 ([4bc2076](https://github.com/cds-snc/ai-answers/commit/4bc20769be9ba79aabc6e8a3557db880549bc150))
* **deps:** bump axios from 1.18.1 to 1.20.0 ([cef11b5](https://github.com/cds-snc/ai-answers/commit/cef11b53d7e726335368aa64ec7f16d0a0d8753b))
* **deps:** bump ip-address from 10.5.1 to 10.7.1 ([826518a](https://github.com/cds-snc/ai-answers/commit/826518a6d5d7dc98da83fedd3ab35146ba347cf7))
* **deps:** bump ip-address from 10.5.1 to 10.7.1 ([4ba64f4](https://github.com/cds-snc/ai-answers/commit/4ba64f448d339fc772752ca9a8c8633a5c6cbf8d))
* **deps:** bump moment from 2.30.1 to 2.31.0 ([5e8538e](https://github.com/cds-snc/ai-answers/commit/5e8538e2a3d95f37c3da6d68de08dba3c154ef70))
* **deps:** bump moment from 2.30.1 to 2.31.0 ([79b314c](https://github.com/cds-snc/ai-answers/commit/79b314cf9dc08f7c5dfd4df4ac51c0411f2556b5))
* **deps:** bump piscina from 5.2.0 to 5.3.2 ([5d8f8c7](https://github.com/cds-snc/ai-answers/commit/5d8f8c7cf6e4720d7fe4fcf7e174fc14b79cdb5a))
* **deps:** bump piscina from 5.2.0 to 5.3.2 ([9fc3b9e](https://github.com/cds-snc/ai-answers/commit/9fc3b9e92626076f61dae50cf4ea7833801473d8))
* remove unsafef debugging ([e5d014a](https://github.com/cds-snc/ai-answers/commit/e5d014adb2b4a78122a51e94c4f087f14ea6813e))
* updated test ([365384c](https://github.com/cds-snc/ai-answers/commit/365384c362a4329b7b0f9e64a76e939e2152714b))

## [1.205.0](https://github.com/cds-snc/ai-answers/compare/v1.204.0...v1.205.0) (2026-09-29)


### Features

* add webpage download cache ([d49a36b](https://github.com/cds-snc/ai-answers/commit/d49a36b46743872d5a6fcd4c70a1bf8451b20cd9))
* expire search caches after one day ([c23f6df](https://github.com/cds-snc/ai-answers/commit/c23f6df4e821f062381bf57147857f141028b44d))
* expire search caches after one day ([8033c2e](https://github.com/cds-snc/ai-answers/commit/8033c2e926b6271a4d91793466db7d5da52e6aa8))


### Bug Fixes

* cache hits and logging ([0df1e35](https://github.com/cds-snc/ai-answers/commit/0df1e355bde2ecb8dbe13e87022d58da027a4b1b))
* create lock for cache deletion if cache is very large ([0fb3367](https://github.com/cds-snc/ai-answers/commit/0fb3367b1e2624e1b885bffe81d84675a8cada17))
* don't worr about cache count just delete everything ([842f0bb](https://github.com/cds-snc/ai-answers/commit/842f0bbc432e8e1e9a0237d6e4a82fd6c2316851))
* labels ([5e49451](https://github.com/cds-snc/ai-answers/commit/5e49451a5c51082d03fab9d7421b5f95421e29bc))
* remove block when cache is being cleared ([ea7103e](https://github.com/cds-snc/ai-answers/commit/ea7103e40802184c4b066ffc09b908120b920d0f))
* remove block when cache is being cleared ([f24c72e](https://github.com/cds-snc/ai-answers/commit/f24c72e9ee0e10e80ff8022ec85401e9f5a967f0))
* remove cbc from searchable domains ([dafdfe3](https://github.com/cds-snc/ai-answers/commit/dafdfe39f6567bc57b2fc5954ab6ace9c4d076e5))
* single s3 bucket call ([a969308](https://github.com/cds-snc/ai-answers/commit/a96930862c9026a105337888cef250ecb50790e8))


### Miscellaneous Chores

* add status of cache to logs ([0134a10](https://github.com/cds-snc/ai-answers/commit/0134a10cf1e37a3c7bd1b00ba9958677bd073d5b))

## [1.204.0](https://github.com/cds-snc/ai-answers/compare/v1.203.0...v1.204.0) (2026-09-29)


### Features

* question number column in assigned chats table ([25c7099](https://github.com/cds-snc/ai-answers/commit/25c70992818b9fc794e01a90d385a2a812a3d4d3))


### Bug Fixes

* announce group cleared or restored when institution changes ([9e5fb65](https://github.com/cds-snc/ai-answers/commit/9e5fb6515660de35efbc7bffa6c07a1a565559b1))
* keep saved group when arrowing institution; tidy users table ([285c9ab](https://github.com/cds-snc/ai-answers/commit/285c9abdfacaaa23c22242e156459ef3eaf731f3))
* per-question links in assigned chats table ([888615f](https://github.com/cds-snc/ai-answers/commit/888615fa298a2af12cda36abfe36f55af99df2f5))
* real links and ARIA fixes on experimental pages ([1efff15](https://github.com/cds-snc/ai-answers/commit/1efff155e1bf9aa83772cfc39f8562ea3e9110ef))
* rebuild indexes via POST, gated network rejects PUT ([c9c8055](https://github.com/cds-snc/ai-answers/commit/c9c80556384658b15ea3047e766060aea482b4cf))


### Miscellaneous Chores

* **deps:** bump ip-address from 10.3.1 to 10.5.1 ([c1dc4c2](https://github.com/cds-snc/ai-answers/commit/c1dc4c2d0c4d94c29480e86247ce5e3626c2cb29))
* **deps:** bump ip-address from 10.3.1 to 10.5.1 ([68d95c3](https://github.com/cds-snc/ai-answers/commit/68d95c3d9b9d4e7112bbdec88c7b678da2b4330d))
* **deps:** bump undici from 7.29.0 to 7.30.0 ([9148880](https://github.com/cds-snc/ai-answers/commit/91488800dc3fdff8076579014dea87e29a78aa52))
* **deps:** bump undici from 7.29.0 to 7.30.0 ([8fcd729](https://github.com/cds-snc/ai-answers/commit/8fcd729f45a5a8c84bcf211397b7b8e11e6c4878))

## [1.203.0](https://github.com/cds-snc/ai-answers/compare/v1.202.0...v1.203.0) (2026-09-28)


### Features

* add a Cognito pool for the Sentinel forwarder's v2 auth ([31d3a53](https://github.com/cds-snc/ai-answers/commit/31d3a53a48d6d5254688e0b2219d0f80a19dd718))
* add a Cognito pool for the Sentinel forwarder's v2 auth ([b6f2ccb](https://github.com/cds-snc/ai-answers/commit/b6f2ccb57d262c5c68c0e10b2d7da56a6ab92806))


### Bug Fixes

* address review on database page forms ([b3cceda](https://github.com/cds-snc/ai-answers/commit/b3cceda1deaf4899ef51d2e0d2cef28e55b2c1d9))
* database integrity checks a11y ([c1b682b](https://github.com/cds-snc/ai-answers/commit/c1b682b96600306fce03717c94da2d53de2d5a74))
* database integrity checks a11y and text size ([d794902](https://github.com/cds-snc/ai-answers/commit/d7949021aff0249ffef759ec57a6d55aa4fc0bdd))
* raise record counts text to 18px ([1f181dc](https://github.com/cds-snc/ai-answers/commit/1f181dc3af460c0f3452d40d1602a77e57c3c0ac))
* rework database page export and import forms for accessibility ([e9a9bae](https://github.com/cds-snc/ai-answers/commit/e9a9bae7c49e919b94a438249db8fe2fa524d8b4))
* rework database page export and import forms for accessibility ([384a18c](https://github.com/cds-snc/ai-answers/commit/384a18c44eba96977f5edbbdd1f7331e9d53e947))
* sort date columns by timestamp so mixed date formats order correctly ([fb3e460](https://github.com/cds-snc/ai-answers/commit/fb3e46055b9aa52071b7ca9aa8c39d4870525230))
* sort table date columns by actual date, not displayed text ([ed7f5cf](https://github.com/cds-snc/ai-answers/commit/ed7f5cfb058894660efe94c0b92ca2e3720b4677))
* sort table date columns by actual date, not displayed text ([26526a6](https://github.com/cds-snc/ai-answers/commit/26526a617ca9b82ba5275ad8bfbfb7d835c29ed7))

## [1.202.0](https://github.com/cds-snc/ai-answers/compare/v1.201.0...v1.202.0) (2026-09-25)


### Features

* add AI Answers QA group and tie groups to institutions ([36a9039](https://github.com/cds-snc/ai-answers/commit/36a9039f8a04ba0896d6a8f2e718b923f0cd538d))
* add AI Answers QA group partners can assign to ([7418963](https://github.com/cds-snc/ai-answers/commit/74189630a2c7207a8e9a266dee59944956517bdf))


### Bug Fixes

* add scope="col" to DatabasePage static table headers ([302cb66](https://github.com/cds-snc/ai-answers/commit/302cb660f5d9afeca4ab402663d187f22f873e65))
* show None, no checkbox when no groups to pick ([daeef6f](https://github.com/cds-snc/ai-answers/commit/daeef6fc5f075d0a9949fb3516ee8bd57aecc996))


### Documentation

* correct stale facts in architecture-quick-ref ([2b45d56](https://github.com/cds-snc/ai-answers/commit/2b45d56effd9644a4d9800f07ac33c8ad6e38813))
* fix stale facts in testing-and-dev ([bd25dd3](https://github.com/cds-snc/ai-answers/commit/bd25dd3c2cf8700fa240ac1fea03bb658c110293))
* noting unassign is narrower than assign for QA group ([f00c0fb](https://github.com/cds-snc/ai-answers/commit/f00c0fb01c44ff88acb84364efcd54e246887e36))


### Miscellaneous Chores

* add TODO for groups shared across institutions ([843dfd8](https://github.com/cds-snc/ai-answers/commit/843dfd82c26eebf36cf0c5774e38e9bb57bd92c6))
* remove the retired Public evaluation page ([738ec5b](https://github.com/cds-snc/ai-answers/commit/738ec5b9dba0e246b3e239e1e868dfbf0fa20af6))

## [1.201.0](https://github.com/cds-snc/ai-answers/compare/v1.200.0...v1.201.0) (2026-09-25)


### Features

* add and correct department service list entries ([bfbcb43](https://github.com/cds-snc/ai-answers/commit/bfbcb43a2c4e8f5864fd672b556f56dd34e7e0e1))
* assign questions to a reviewer from the Chat dashboard (3/7) ([fd65f94](https://github.com/cds-snc/ai-answers/commit/fd65f94c70a629fa4bd2b3decccf2a6b980821f0))
* assign reviewer per question (2b/7) ([34220f3](https://github.com/cds-snc/ai-answers/commit/34220f35eb3c87f9feacf567a7866580c0383caa))
* chat assignment endpoints (2/7) ([12d74dd](https://github.com/cds-snc/ai-answers/commit/12d74dd8aa1287079a68a1e4e5f61557df87c886))
* dashboard pre-filter preferences (7/7) ([fc1ec79](https://github.com/cds-snc/ai-answers/commit/fc1ec796ea3c851142b549cdf3e9db12338f62d1))
* filter chat, eval, export and viewer endpoints by reviewer group (4/7) ([aed7b08](https://github.com/cds-snc/ai-answers/commit/aed7b08c87270f3e5b7176292306a2c1cd28ffb4))
* institution and group on user accounts (1/7) ([eb00f2e](https://github.com/cds-snc/ai-answers/commit/eb00f2e6f53a83c65db445c28a61cbbc756714b6))
* Manage your account page (6/7) ([6219a80](https://github.com/cds-snc/ai-answers/commit/6219a807c1e5a63b55d216a31b08bf09b4adcb3e))
* reviewer group filter on the metrics endpoints (sweep) (5/7) ([79ff3ba](https://github.com/cds-snc/ai-answers/commit/79ff3ba225b33d855e0145bd11bc2044790693a2))
* reviewer picker grouped by you, your group, your institution ([daca6fe](https://github.com/cds-snc/ai-answers/commit/daca6fe4a76be569fe86245b18b41acba5ec253b))
* warn partners before saving an institution or group ([7a5f40f](https://github.com/cds-snc/ai-answers/commit/7a5f40f4961ad7ca17d17a6237fdbdf85421a267))
* warn partners before saving an institution or group ([79c25cd](https://github.com/cds-snc/ai-answers/commit/79c25cd0fdac9238ae3c910930f516de7c3cf5c4))


### Bug Fixes

* correct French grammar in account lock notice ([48e0eca](https://github.com/cds-snc/ai-answers/commit/48e0ecaec230a18ffbcbad1088d7b471caea50ac))
* rename the account page heading to "Your assigned questions" ([212b486](https://github.com/cds-snc/ai-answers/commit/212b4863ac649c64a279768ebecbbca257c38f09))


### Code Refactoring

* backend UserService for profile and membership (7b/7) ([78568ae](https://github.com/cds-snc/ai-answers/commit/78568ae8e604fa6ff4696f45b9958d55ab1b197b))

## [1.200.0](https://github.com/cds-snc/ai-answers/compare/v1.199.0...v1.200.0) (2026-09-21)


### Features

* Eval-informed checkmark column on the Eval dashboard ([5a67682](https://github.com/cds-snc/ai-answers/commit/5a676826fdb739644e557426fd341e9df2ca149b))
* Hard guard against any value for search and allow globally chan… ([933a604](https://github.com/cds-snc/ai-answers/commit/933a604abcddac588c146c775782a8b205e90353))


### Bug Fixes

* proper label key ([ba1bdd5](https://github.com/cds-snc/ai-answers/commit/ba1bdd51515021be8d52e6342c3190d14a423bbd))
* small changes to look of experimental page ([4be8bc4](https://github.com/cds-snc/ai-answers/commit/4be8bc4d6176425c0b057ed93e31f2cfd83026dc))


### Miscellaneous Chores

* review sugtgestions ([c3d4aae](https://github.com/cds-snc/ai-answers/commit/c3d4aaef1a6621d531dc7aa10d2fbb8e0cd91c78))

## [1.199.0](https://github.com/cds-snc/ai-answers/compare/v1.198.0...v1.199.0) (2026-09-21)


### Features

* add scoped LoadingOverlay, drop redundant DataTables processing ([268d2e5](https://github.com/cds-snc/ai-answers/commit/268d2e5378bd2cee30b9c303cdd827688507453a))


### Bug Fixes

* group chat log export options inside the filter panel ([da6be0f](https://github.com/cds-snc/ai-answers/commit/da6be0fb10be08c74fb073931e41f492759fe35a))
* group log exports inside filter a11y ([2a513ef](https://github.com/cds-snc/ai-answers/commit/2a513efa8cdd39de5806dae7ecf24fa064f9121c))
* name EvalPage metrics tables with sr-only captions ([41a0858](https://github.com/cds-snc/ai-answers/commit/41a08580ab935e7ee84dea34703ac6e726f01434))
* name EvalPage metrics tables with sr-only captions ([c7aaa01](https://github.com/cds-snc/ai-answers/commit/c7aaa01eeb2773ce8a5547751b3ea777ae495ceb))


### Miscellaneous Chores

* delete test, not needed ([d540623](https://github.com/cds-snc/ai-answers/commit/d540623d273a190077111b73a789644605509c8e))


### Code Refactoring

* migrate error-status consumers onto useErrorStatus ([92dd4fb](https://github.com/cds-snc/ai-answers/commit/92dd4fbcdc9a35ace0dda6f75f366d9109a14e5d))

## [1.198.0](https://github.com/cds-snc/ai-answers/compare/v1.197.0...v1.198.0) (2026-09-18)


### Features

* add webpage cache lifecycle rule ([106d504](https://github.com/cds-snc/ai-answers/commit/106d504467ffadc09de71918b2ab91968bf239fe))

## [1.197.0](https://github.com/cds-snc/ai-answers/compare/v1.196.0...v1.197.0) (2026-09-18)


### Features

* health check for canada.ca search ([875f280](https://github.com/cds-snc/ai-answers/commit/875f280300819526bc76713ac67eeec16a8bd72c))
* health check for canada.ca search ([e50cc63](https://github.com/cds-snc/ai-answers/commit/e50cc6353111faf23cc06808ed52004aaa1d0a47))


### Bug Fixes

* harden Canada.ca search result handling ([a5c902b](https://github.com/cds-snc/ai-answers/commit/a5c902b56701319f44d524bf554af9709880e3ec))


### Miscellaneous Chores

* add test coverage ([37e6c28](https://github.com/cds-snc/ai-answers/commit/37e6c28f44ad62653896a65d7b700555d45e8f05))
* cleanup docs, remove bad comments ([b89debc](https://github.com/cds-snc/ai-answers/commit/b89debc599218ab208e2a233fed7f86346ccdb2a))

## [1.196.0](https://github.com/cds-snc/ai-answers/compare/v1.195.0...v1.196.0) (2026-09-16)


### Features

* name the user and changed field in UsersPage's save/delete outcome ([fd8f644](https://github.com/cds-snc/ai-answers/commit/fd8f64495f5273c39ab4fa08e975b77a1ff06925))


### Bug Fixes

* disable Save when a staged select reverts to its original value ([02f3396](https://github.com/cds-snc/ai-answers/commit/02f33968a4a3d865e3b09af915932b59a62a5a08))
* session load error via useErrorStatus ([cd524f5](https://github.com/cds-snc/ai-answers/commit/cd524f54bf9e62ffbd1b3a7f6fe929ae98ed0acf))
* stop autosaving role/status selects on UsersPage ([9bba385](https://github.com/cds-snc/ai-answers/commit/9bba3850b86ca217bfd263afda5b39a01d56bd75))
* stop autosaving role/status selects on UsersPage ([b703b8f](https://github.com/cds-snc/ai-answers/commit/b703b8f17a7ca7f03c046517bf2e00044ebbbfdc))
* update ossf scorecard action ([a4e8f87](https://github.com/cds-snc/ai-answers/commit/a4e8f87a7caedc590dc4a2a5c6937c1506e7750a))
* update ossf scorecard action ([dc04151](https://github.com/cds-snc/ai-answers/commit/dc0415188da78ff23b5e5c0ecf90004938d26338))


### Miscellaneous Chores

* **deps:** bump @vitest/mocker and vitest ([f25e89a](https://github.com/cds-snc/ai-answers/commit/f25e89a8ade810203f567d732533bbfced537a4c))
* **deps:** bump baseline-browser-mapping from 2.9.13 to 2.11.21 ([499430a](https://github.com/cds-snc/ai-answers/commit/499430a1802e6956213f916103d1e5d0611e0baf))
* **deps:** bump browserslist from 4.28.1 to 4.28.9 ([837370e](https://github.com/cds-snc/ai-answers/commit/837370e0851cd7490c57f753b5c6ce373f185234))
* **deps:** bump browserslist from 4.28.1 to 4.28.9 ([4ddb9ad](https://github.com/cds-snc/ai-answers/commit/4ddb9ad14fe748dc75ab94aa4602f359d3588e54))
* **deps:** bump qs and express ([390de02](https://github.com/cds-snc/ai-answers/commit/390de02808e1b88ca08fff47d199517c057f22c4))
* **deps:** bump qs and express ([e248355](https://github.com/cds-snc/ai-answers/commit/e248355aa601a6c06a5c5df39864987e197bf2a2))

## [1.195.0](https://github.com/cds-snc/ai-answers/compare/v1.194.1...v1.195.0) (2026-09-10)


### Features

* add shared trade scenario file ([082cf0e](https://github.com/cds-snc/ai-answers/commit/082cf0e231336b041ce6845683ce4a2beaa43879))


### Bug Fixes

* add more trade details ([8aee834](https://github.com/cds-snc/ai-answers/commit/8aee83471ae9dd1972ba05daf763cda9207236b7))
* alias bizpal to ISED ([7faeef7](https://github.com/cds-snc/ai-answers/commit/7faeef71d4f56f166db2564ce669242004100a92))
* final code review ([d30e6b4](https://github.com/cds-snc/ai-answers/commit/d30e6b4177fc3a43947a3ccd0d8114cf78d4bfcb))
* fine tuning ([b312628](https://github.com/cds-snc/ai-answers/commit/b312628f6f0a727fb928f6042a3d7facc2864717))
* regional dev matching issues ([24c7cdc](https://github.com/cds-snc/ai-answers/commit/24c7cdca6dd69625af0bab4d7a5b46abeb5c8e58))
* route About/How-to load states through StatusMessage ([e856bdd](https://github.com/cds-snc/ai-answers/commit/e856bddcd15a46562c0121eb8bc5f9c922d94af7))

## [1.194.1](https://github.com/cds-snc/ai-answers/compare/v1.194.0...v1.194.1) (2026-09-09)


### Bug Fixes

* code review fixes ([4ecc1e0](https://github.com/cds-snc/ai-answers/commit/4ecc1e08ee106556f6cc74c2e726529fe0832c6f))
* downloadWebPage improvements ([b6301a1](https://github.com/cds-snc/ai-answers/commit/b6301a13efdff6537225b0f65d7302959f07d650))
* performance and truncation ([9e5b762](https://github.com/cds-snc/ai-answers/commit/9e5b7628f3dd5b5c804b05ea1f43004a1e454dab))
* remove clone ([64e80e7](https://github.com/cds-snc/ai-answers/commit/64e80e733a26ba18732e6a38f9d3e0d0765c593c))
* remove dead t() fallback strings ([6ed3f63](https://github.com/cds-snc/ai-answers/commit/6ed3f63d92093fd97d25666c72fa19d6cc946f4d))
* remove dead t() fallback strings ([e00d641](https://github.com/cds-snc/ai-answers/commit/e00d641f076c4954be315866a6e1928527d1da31))
* strip dead t() fallback from AdminPage.js nav aria-label ([06dafb2](https://github.com/cds-snc/ai-answers/commit/06dafb22323456f21aebfd2c968dc6f0c4084851))


### Miscellaneous Chores

* **deps:** bump qs from 6.15.2 to 6.16.0 in /server ([d585ef2](https://github.com/cds-snc/ai-answers/commit/d585ef2cd8768b0786f8a96c120626bebeb46a29))


### Code Refactoring

* delete unused CSS from admin.css ([002a5c6](https://github.com/cds-snc/ai-answers/commit/002a5c6a987f065b58992f670b2e03c0715b8d33))
* delete unused CSS from chat.css ([e4ee825](https://github.com/cds-snc/ai-answers/commit/e4ee825bc3d818fb09004c4926ba9e347f9134ea))
* delete unused CSS from global.css ([69e3281](https://github.com/cds-snc/ai-answers/commit/69e3281ae11a0bd9b866a849494ae57bf6034ae2))

## [1.194.0](https://github.com/cds-snc/ai-answers/compare/v1.193.2...v1.194.0) (2026-09-08)


### Features

* show URL filter in Partner dashboard's advanced section ([6a67ad2](https://github.com/cds-snc/ai-answers/commit/6a67ad23bc985a9d46ced5aae5ced038b2a9ea96))
* show URL filter in Partner dashboard's advanced section ([c00b16b](https://github.com/cds-snc/ai-answers/commit/c00b16b4451a686d3b72e1163f8c910daba02ee1))


### Bug Fixes

* expert review panel a11y pass ([a7f92dc](https://github.com/cds-snc/ai-answers/commit/a7f92dca01415f409f76c69609490ff5ece2a28c))
* remove redundant title attrs from auth form inputs ([9d21458](https://github.com/cds-snc/ai-answers/commit/9d21458382aa3bf41a65881caf87bcf02add1dbc))


### Documentation

* add rule for keeping PRs human-reviewable ([32c3727](https://github.com/cds-snc/ai-answers/commit/32c37279ecc7706e53b7180315caa794383a95ca))
* fix stale dashboard section, counts and gray-matter note in com… ([d261cf2](https://github.com/cds-snc/ai-answers/commit/d261cf2e3a818776cd1a2efa8256dc6cf4c7e774))


### Code Refactoring

* retire .wb-inv in favour of .sr-only/.skip-link ([a1b6147](https://github.com/cds-snc/ai-answers/commit/a1b614747a9ba257463da2c1196c5cf93dc16721))

## [1.193.2](https://github.com/cds-snc/ai-answers/compare/v1.193.1...v1.193.2) (2026-08-31)


### Bug Fixes

* revise for wait times ([4389636](https://github.com/cds-snc/ai-answers/commit/4389636b69a191597327b9c1a5bc1304da6a8427))
* tighten diagrams ([dededb2](https://github.com/cds-snc/ai-answers/commit/dededb25c502d903536a81e18d9ae3003605c3d4))
* update all docs ([7fedac0](https://github.com/cds-snc/ai-answers/commit/7fedac0254b0ec0cf25752dc96f8f307d79a6b14))

## [1.193.1](https://github.com/cds-snc/ai-answers/compare/v1.193.0...v1.193.1) (2026-08-28)


### Bug Fixes

* route all admin screen-reader announcements through one site-wide live… ([b229601](https://github.com/cds-snc/ai-answers/commit/b229601e5c85a9f61e30882ae981b9c367744729))


### Documentation

* trim AGENTS.md, remove duplication, fold examples to 1 liners ([a5a2170](https://github.com/cds-snc/ai-answers/commit/a5a2170076878571ed5e58632ce51d54ab8de1a8))
* trim AGENTS.md, remove duplication, fold examples to 1 liners ([e8bf79e](https://github.com/cds-snc/ai-answers/commit/e8bf79e67511b4812e587a0c17eda5389c42e02f))
* trim dashboards.md, rewrite tables.md for the shared table design ([1d22b81](https://github.com/cds-snc/ai-answers/commit/1d22b811b737f3580b4b4c2ec35974baf3c4451e))
* trim dashboards.md, rewrite tables.md for the shared table design ([b0869ce](https://github.com/cds-snc/ai-answers/commit/b0869ced4a748239c8c124f09762db21ce543ae1))
* trim design-system.md to rules ([0e2dfb3](https://github.com/cds-snc/ai-answers/commit/0e2dfb3a8f29056dc4bd151917096936635123d6))
* trim design-system.md to rules ([ae070e1](https://github.com/cds-snc/ai-answers/commit/ae070e175c31d28a8198e34ce73505c68f4bb9d2))
* trim status-and-error-messaging.md to rules and reference points ([bb8dd0b](https://github.com/cds-snc/ai-answers/commit/bb8dd0b0d38bec174dd34ff36b8d38e4d6a11082))
* trim status-and-error-messaging.md to rules and reference points ([84d9600](https://github.com/cds-snc/ai-answers/commit/84d960062d98c043fed422e3e596e20e8e7f14bb))

## [1.193.0](https://github.com/cds-snc/ai-answers/compare/v1.192.1...v1.193.0) (2026-08-28)


### Features

* more reliable dashboard tables readable by screen readers, AutoEval o… ([2a1786f](https://github.com/cds-snc/ai-answers/commit/2a1786f69631e916fe7ba088957efe76fa442c70))
* more reliable screen-reader reading of grouped dashboard tables, AutoEval on the grouped table, GC DS-style table controls ([8296784](https://github.com/cds-snc/ai-answers/commit/82967840e9670c4bb1800d6f60cbdbd4c23501e9))

## [1.192.1](https://github.com/cds-snc/ai-answers/compare/v1.192.0...v1.192.1) (2026-08-27)


### Bug Fixes

* add scope="col" and caption to ChatViewer's log-entries table ([aa1a0c1](https://github.com/cds-snc/ai-answers/commit/aa1a0c10a04cde502ee70fff7a40a8c18ea8fbf1))
* add scope="col" and caption to ChatViewer's log-entries table ([159a9a2](https://github.com/cds-snc/ai-answers/commit/159a9a230be77a249d844c9c2c5bca6f23140d44))
* give account-side route changes proper focus, page titles, and reading order ([d82b5a3](https://github.com/cds-snc/ai-answers/commit/d82b5a3ec7a84bd1271c7dca312be05a30461c42))
* give account-side route changes proper focus, page titles, and reading order ([c91b8ee](https://github.com/cds-snc/ai-answers/commit/c91b8ee53342ef7689bd6e93f52a24a35a3bc61a))


### Documentation

* capture accessibility-review and code-reuse lessons learned ([a695837](https://github.com/cds-snc/ai-answers/commit/a695837f4539f4cccb2d4022a6ee81ae773e2dca))
* capture accessibility-review and code-reuse lessons learned ([1f00707](https://github.com/cds-snc/ai-answers/commit/1f0070753b266f083fde81aa8d4e18189ce7837b))
* make accessibility-review skill terser to cut load cost ([c9d22fc](https://github.com/cds-snc/ai-answers/commit/c9d22fc0449c8458079605028c44d9ded4aa2269))
* make accessibility-review skill terser to cut load cost ([d6c54e0](https://github.com/cds-snc/ai-answers/commit/d6c54e0e6525153c0e6f0d22beefb8bd46970dbf))

## [1.192.0](https://github.com/cds-snc/ai-answers/compare/v1.191.6...v1.192.0) (2026-08-27)


### Features

* redesign ChatViewer admin page for accessibility ([f4e89a7](https://github.com/cds-snc/ai-answers/commit/f4e89a7f69a3bda6a09b75a182ed3587ac065e0d))
* redesign ChatViewer admin page for accessibility ([e301cc7](https://github.com/cds-snc/ai-answers/commit/e301cc765f741f9ebd3432e9ff31f00263f7a3a2))


### Bug Fixes

* capture focus at click-time so Apply's auto-close doesn't lose it to a disabled button ([46ffa3a](https://github.com/cds-snc/ai-answers/commit/46ffa3aa31672350f693be08eb514dbb03e58f8a))
* chat ID lookup correctness and accessibility fixes ([093d8b0](https://github.com/cds-snc/ai-answers/commit/093d8b0c7ee170a4ef6647441313f0d4a1c726a6))
* code review ([9f910b6](https://github.com/cds-snc/ai-answers/commit/9f910b6eae10b8708a77a1485b43b9dd4f8f27dc))
* mark interrupted eval-analysis run as a warning, not info ([265d6c3](https://github.com/cds-snc/ai-answers/commit/265d6c31c55050b260fa9a3864394e65a71ff06b))
* mark interrupted eval-analysis run as a warning, not info ([decf78c](https://github.com/cds-snc/ai-answers/commit/decf78cb94ff69557a691b6133dd716a07331683))
* raw untranslated err.message to text except true developer strings ([d7ab90e](https://github.com/cds-snc/ai-answers/commit/d7ab90e7e092eac4afe467d70ebc87de5fca1908))
* replace text-glyph disclosure chevron with a CSS mask ([7ac85e7](https://github.com/cds-snc/ai-answers/commit/7ac85e77e1974e67958fe426b133f3e6d60120a7))
* replace text-glyph disclosure chevron with a CSS mask ([e4de494](https://github.com/cds-snc/ai-answers/commit/e4de49406a4dfb5297f0860c48d342fee12c52b4))
* restore chevron visibility in forced-colors mode ([09db432](https://github.com/cds-snc/ai-answers/commit/09db43296af88d978f9f7faa23734d453a8a4235))
* restore focus to filter panel summary when Apply auto-closes it ([46661e1](https://github.com/cds-snc/ai-answers/commit/46661e195e870c08c60dd493fceb3fdb7b66029a))
* stop showing raw untranslated err.message to users ([1edee94](https://github.com/cds-snc/ai-answers/commit/1edee94217bbce1e3852b1b323dd65ecec1478cb))

## [1.191.6](https://github.com/cds-snc/ai-answers/compare/v1.191.5...v1.191.6) (2026-08-25)


### Bug Fixes

* remove un-pausable auto-redirects, only navigate to admin when a… ([5a8cd31](https://github.com/cds-snc/ai-answers/commit/5a8cd316f830783f3bf2535fb6d0cd3004a8b17b))

## [1.191.5](https://github.com/cds-snc/ai-answers/compare/v1.191.4...v1.191.5) (2026-08-25)


### Bug Fixes

* add date ([a9c6e16](https://github.com/cds-snc/ai-answers/commit/a9c6e1665506d795451f9922fe85b151734e6f26))
* announce admin-view mode to screen readers on chat load ([cc09e2d](https://github.com/cds-snc/ai-answers/commit/cc09e2d3d628f86febb6ad79882433a3d2b1c795))
* announce admin-view mode to screen readers on chat load ([988e780](https://github.com/cds-snc/ai-answers/commit/988e78055d8bb1d109c2a262b77b7e87fc78bcd0))
* pause between admin hint and label in aria-labelledby announcement ([03b2120](https://github.com/cds-snc/ai-answers/commit/03b212083f3b59c55798e594993d4c579f31d29d))
* update FIN scenario for USA tariffs ([e66030a](https://github.com/cds-snc/ai-answers/commit/e66030a47c3dbb9f2be7cbe6273938581aacbaa3))
* update per discuss with Annie ([87e0ffa](https://github.com/cds-snc/ai-answers/commit/87e0ffa0e29448b8c1db398af011ea5beea48b46))
* update url to avoid ([1bc2ea9](https://github.com/cds-snc/ai-answers/commit/1bc2ea9647ba934617619fd90381b88eea7ff4e2))

## [1.191.4](https://github.com/cds-snc/ai-answers/compare/v1.191.3...v1.191.4) (2026-08-25)


### Bug Fixes

* add sr-only useSrAnnouncer to Statusmessages, add consumers, a11y chat-options ([930f54f](https://github.com/cds-snc/ai-answers/commit/930f54f6aa9dcf1f255eb63229fe58bcbecc26b1))
* referring-URL Apply/Clear a11y polish, shared sr-announcer hook, status-messaging docs extraction ([41f13cf](https://github.com/cds-snc/ai-answers/commit/41f13cf09f46709a0b305f883bf2a13384afbe0c))


### Miscellaneous Chores

* remove dead handleSearchToggle pass-through, document why ([8415631](https://github.com/cds-snc/ai-answers/commit/84156311b7b18b00fdcdfaa18a58626a324ae662))

## [1.191.3](https://github.com/cds-snc/ai-answers/compare/v1.191.2...v1.191.3) (2026-08-24)


### Bug Fixes

* complete admin-language handling for referring/citation URLs ([60a8503](https://github.com/cds-snc/ai-answers/commit/60a8503d535301803b7991b28225e70ae5649fc8))
* language-aware display for non-EN/FR questions and answers ([7c584f2](https://github.com/cds-snc/ai-answers/commit/7c584f223c7067d0a65ea0b691f71b54bb223b35))

## [1.191.2](https://github.com/cds-snc/ai-answers/compare/v1.191.1...v1.191.2) (2026-08-24)


### Bug Fixes

* serialize authentication requests ([d4461f5](https://github.com/cds-snc/ai-answers/commit/d4461f584a8c85ec0f2f3f56144265c439405ad9))
* wait for logout before redirecting ([5069d80](https://github.com/cds-snc/ai-answers/commit/5069d8022098958307c9ea11b54a3f597e06e113))
* wait for logout before redirecting ([f285e04](https://github.com/cds-snc/ai-answers/commit/f285e04459415eed979ec60ded8617046b43407f))

## [1.191.1](https://github.com/cds-snc/ai-answers/compare/v1.191.0...v1.191.1) (2026-08-24)


### Bug Fixes

* address PR review comments on how-to pages ([94927d6](https://github.com/cds-snc/ai-answers/commit/94927d6628237aa2ec9e654bc14654805b564946))
* double icon bug, already part of statusmessage ([c63071e](https://github.com/cds-snc/ai-answers/commit/c63071e36b005b42343b80662c7d26c36bee2699))
* double icon bug, already part of statusmessage ([9a5488b](https://github.com/cds-snc/ai-answers/commit/9a5488b4f3e18e680fcac8c5fc163fd88184076c))

## [1.191.0](https://github.com/cds-snc/ai-answers/compare/v1.190.4...v1.191.0) (2026-08-24)


### Features

* redesign scenario override testing UI for accessibility ([a1aa388](https://github.com/cds-snc/ai-answers/commit/a1aa388337fdadbcf42414cabb1f8dad5a5e0b44))


### Bug Fixes

* notify when enabling a scenario override silently disables another ([8fe9620](https://github.com/cds-snc/ai-answers/commit/8fe96207413aee0340f10f6e1a0c1444053c1844))
* restrict permissive CORS to availability endpoint ([6911075](https://github.com/cds-snc/ai-answers/commit/6911075667714ff22276316e012d101f00493198))

## [1.190.4](https://github.com/cds-snc/ai-answers/compare/v1.190.3...v1.190.4) (2026-08-23)


### Bug Fixes

* address code-review findings on admin chat-ID tools ([d9bf452](https://github.com/cds-snc/ai-answers/commit/d9bf452d83e66016e615159731dfac620034060a))
* admin page accessibility rebuild — chat-ID tools, H1 wording, bilingual messages ([8262847](https://github.com/cds-snc/ai-answers/commit/82628477487dac24cbf71e35f45f76901836ca2d))
* batch pages accessibility overhaul (live regions, focus, pause c… ([cc48149](https://github.com/cds-snc/ai-answers/commit/cc481490d29eb5b571393675c44d13283d39d2ce))
* batch pages accessibility overhaul (live regions, focus, pause control) ([f92c1c3](https://github.com/cds-snc/ai-answers/commit/f92c1c3642ffbad113f2c765d4365e4083f7898c))
* bump warning-box text to yellow-750 for AA contrast ([683cba6](https://github.com/cds-snc/ai-answers/commit/683cba656697d57c3c9d46a48386f9002e4eef48))
* bump warning-box text to yellow-750 for AA contrast ([3889f9b](https://github.com/cds-snc/ai-answers/commit/3889f9b4e0b56f9de6c1a80049895d54ef47ae73))
* correct heading structure across admin dashboards ([3b98cbb](https://github.com/cds-snc/ai-answers/commit/3b98cbb9124d97bd8ff5049a3d5aad04acea4640))
* distinguish sr-only filter heading text ([bab5b6c](https://github.com/cds-snc/ai-answers/commit/bab5b6c61f8c3608646c07f882e4555bd6455af2))
* metrics dashboard a11y and error visibility ([84b30f5](https://github.com/cds-snc/ai-answers/commit/84b30f543516238caf36ce57a4b91750aee2d720))
* metrics dashboard accessibility, filter/loading consolidation, and service-call telemetry ([145cf63](https://github.com/cds-snc/ai-answers/commit/145cf6351f392ae174f10547d5ead454c3382520))
* update to reflect audit corrections and refinement ([5dfe2f9](https://github.com/cds-snc/ai-answers/commit/5dfe2f940feb80acd3ff1e54acca43441408beeb))
* update to reflect audit corrections and refinement ([b54ecc7](https://github.com/cds-snc/ai-answers/commit/b54ecc7f79471c87c95ff9c882bd56485ed72cf2))

## [1.190.3](https://github.com/cds-snc/ai-answers/compare/v1.190.2...v1.190.3) (2026-08-21)


### Bug Fixes

* add aria-label to Page language column header ([30f7a3b](https://github.com/cds-snc/ai-answers/commit/30f7a3bc85d012813fe9603a6d4ae4247a93fe34))
* correct filter-pill regression and locale punctuation ([a265da7](https://github.com/cds-snc/ai-answers/commit/a265da7cbd8eca0098aac2150c487206026dda27))
* overhaul chat and eval dashboard search, sort, and table layout ([44b767f](https://github.com/cds-snc/ai-answers/commit/44b767fe53105483544eb8328e15ba9947563534))
* upgrade body-parser ([20013b4](https://github.com/cds-snc/ai-answers/commit/20013b43ba1e7fd74d3bc25e4b4064e1d56af12c))
* upgrade body-parser ([473bab6](https://github.com/cds-snc/ai-answers/commit/473bab66ae77bfd60d6093da53931a538b87f188))
* upgrade mongoose ([bf5a077](https://github.com/cds-snc/ai-answers/commit/bf5a077b3d132370449f36fbad78d5384068a446))
* upgrade mongoose ([aefdf82](https://github.com/cds-snc/ai-answers/commit/aefdf826e2dadc8b5f8768aae4b2b29cfbf22a36))
* validate DocumentDB capability probe dispatch ([018be2b](https://github.com/cds-snc/ai-answers/commit/018be2b302f51002f1bac033aa8331dca61d55b8))

## [1.190.2](https://github.com/cds-snc/ai-answers/compare/v1.190.1...v1.190.2) (2026-08-21)


### Bug Fixes

* resolve sharp branch merge conflict ([6ffba70](https://github.com/cds-snc/ai-answers/commit/6ffba7026446bee9014317e82b84bcf12bfb1969))
* update nanoid to patched version ([1729247](https://github.com/cds-snc/ai-answers/commit/1729247f9e8ecffc44888754cd09872173c2db68))
* update nanoid to patched version ([dd655f0](https://github.com/cds-snc/ai-answers/commit/dd655f01f25bb38c22fee63dec3cbef077926ad2))
* upgrade brace-expansion ([36ddd89](https://github.com/cds-snc/ai-answers/commit/36ddd89cd23a5b102e12cd54d9e1a0ef10e17ad6))
* upgrade brace-expansion ([690aeb7](https://github.com/cds-snc/ai-answers/commit/690aeb7d2901685e2df34e59cbb3655cba9d36b7))
* upgrade ip-address ([0b6f83e](https://github.com/cds-snc/ai-answers/commit/0b6f83e37c724845ae8dfb516b5fbd892b56344b))
* upgrade ip-address ([56c918e](https://github.com/cds-snc/ai-answers/commit/56c918e0f0fdc3641137ddb76b3a02ae1df03655))
* upgrade ip-address ([37ecf90](https://github.com/cds-snc/ai-answers/commit/37ecf90b86043317a0b7c4f4f16a581be1b4a2c7))
* upgrade ip-address ([191643a](https://github.com/cds-snc/ai-answers/commit/191643a4fa9df358ecc3a531df5a21705ad82f36))
* upgrade sharp ([a16dffc](https://github.com/cds-snc/ai-answers/commit/a16dffccc7187ab2da577cd7ea9b95ebdff47ed9))
* upgrade sharp ([717906b](https://github.com/cds-snc/ai-answers/commit/717906b359e0d6a946b2d954eaa8abd8529b690a))

## [1.190.1](https://github.com/cds-snc/ai-answers/compare/v1.190.0...v1.190.1) (2026-08-20)


### Bug Fixes

* restore FR blog posts section on About page, clean markdown artifacts ([8c805e6](https://github.com/cds-snc/ai-answers/commit/8c805e6236f8268e7e2901fd4d55982f78097b26))

## [1.190.0](https://github.com/cds-snc/ai-answers/compare/v1.189.2...v1.190.0) (2026-08-20)


### Features

* add row grouping visuals and global search to chat dashboard ([634498a](https://github.com/cds-snc/ai-answers/commit/634498a569a63be662f50e20d2b36e7fb33bcba4))
* restructure chat dashboard to show question/answer rows with se… ([0a4d4c9](https://github.com/cds-snc/ai-answers/commit/0a4d4c94f3a7162e306c66dd1b2cf2d2d733252e))
* restructure chat dashboard to show question/answer rows with service filter ([5e69ab3](https://github.com/cds-snc/ai-answers/commit/5e69ab3a8560bff3bc42dcf1027b727bc800d409))

## [1.189.2](https://github.com/cds-snc/ai-answers/compare/v1.189.1...v1.189.2) (2026-08-19)


### Bug Fixes

* restore accessible-name test coverage in FilterPanel tests ([d62ef02](https://github.com/cds-snc/ai-answers/commit/d62ef0254928850c347f5889e7344e250b4436b6))
* use hyphen in FedDev-Ontario abbrKey to fix scenario-override and eval-analysis 400/500s ([6eaf51e](https://github.com/cds-snc/ai-answers/commit/6eaf51eb5685349213a460eae07ea6736e007ba8))

## [1.189.1](https://github.com/cds-snc/ai-answers/compare/v1.189.0...v1.189.1) (2026-08-19)


### Bug Fixes

* Jennifer review and style guide ([be9997c](https://github.com/cds-snc/ai-answers/commit/be9997c68ff23b8054d7c5b87fbdc14ae2216b7f))

## [1.189.0](https://github.com/cds-snc/ai-answers/compare/v1.188.1...v1.189.0) (2026-08-19)


### Features

* consistent StatusMessage adoption across admin ([d27aefa](https://github.com/cds-snc/ai-answers/commit/d27aefaf3893a122d2c741ee9eb1a33d3b055291))
* sr-only announcements `nonce` prop for persistent regions ([7941e24](https://github.com/cds-snc/ai-answers/commit/7941e24bcf855cbe00d798d8ac0f8cb2d93b0489))
* statusmessages for VectorPage ([858d225](https://github.com/cds-snc/ai-answers/commit/858d22582ec0d657cd026660311e36cfc811f672))


### Bug Fixes

* accessibility skill improvements ([dfcdff9](https://github.com/cds-snc/ai-answers/commit/dfcdff958f955caeb96976525d11c0a9fd6cb9fd))
* address StatusMessage review findings and standardize box sizing ([b322276](https://github.com/cds-snc/ai-answers/commit/b32227644444e97612d7ba53f2e7de12f8d9acc0))
* extend accessibility fixes to DatabasePage, ConnectivityPage, SettingsPage ([d5ca282](https://github.com/cds-snc/ai-answers/commit/d5ca282fe961353ac9619a020ebff1884559ffe1))
* remove resolved design-review TODOs on StatusMessage call sites ([6006ea8](https://github.com/cds-snc/ai-answers/commit/6006ea89df43bc95c0ac38bf44c74eecc60444a3))
* remove resolved design-review TODOs on StatusMessage call sites ([fe39be1](https://github.com/cds-snc/ai-answers/commit/fe39be1b6964d42ad13e5c805610e4fd51be8249))
* use success variant for completed DatabasePage actions, flag remaining gaps ([bb66cc8](https://github.com/cds-snc/ai-answers/commit/bb66cc84f7a12f81c2fe422e4e7f2d759da96f8f))

## [1.188.1](https://github.com/cds-snc/ai-answers/compare/v1.188.0...v1.188.1) (2026-08-18)


### Bug Fixes

* colour contrast, css cleanup ([b05a1c6](https://github.com/cds-snc/ai-answers/commit/b05a1c658825ecf9378171e140904e02727a0e4d))
* colour contrast, css cleanup ([dcfee8b](https://github.com/cds-snc/ai-answers/commit/dcfee8b11478d6332894aeb36fff567adff9c529))
* correct 2FA resend error state and reset-password validation gaps ([52d7bfe](https://github.com/cds-snc/ai-answers/commit/52d7bfe8e690985a529cd86042bbd3b28cea9b58))
* staff account page accessibility follow-ups ([fb71728](https://github.com/cds-snc/ai-answers/commit/fb717283236f4384f93789b4b99c9daff3e45629))
* staff account page accessibility follow-ups ([e59b7b8](https://github.com/cds-snc/ai-answers/commit/e59b7b8f3a7ddbc49f203163db40c4206032ed1b))

## [1.188.0](https://github.com/cds-snc/ai-answers/compare/v1.187.0...v1.188.0) (2026-08-18)


### Features

* create partial downloaded pill ([3118923](https://github.com/cds-snc/ai-answers/commit/3118923e69185e2aa6ef68bfb972a394dbb08ae0))
* design refinements pills, warning colour ([396a5b6](https://github.com/cds-snc/ai-answers/commit/396a5b6d9ffb1f88b1870c0e4e2366b5c2595689))
* moved shared functions to prevent drift ([5af873d](https://github.com/cds-snc/ai-answers/commit/5af873d1ef7750eff2262a48bb859985d43730ed))


### Bug Fixes

* hasDownload string-status handling in eval dashboard search/sort ([964aa72](https://github.com/cds-snc/ai-answers/commit/964aa7216cd3784d0a2bd0b7dc767ef760a60eee))

## [1.187.0](https://github.com/cds-snc/ai-answers/compare/v1.186.0...v1.187.0) (2026-08-14)


### Features

* update accessibility, design md skill ([38795c2](https://github.com/cds-snc/ai-answers/commit/38795c21a6d559a0740d7e9684d7372f6b9be7f8))
* update accessibility, design md skill ([6064c27](https://github.com/cds-snc/ai-answers/commit/6064c278e2cc07403b4286b837297835d9062ec1))


### Bug Fixes

* fixes from PR review by Jennifer ([cc19638](https://github.com/cds-snc/ai-answers/commit/cc19638ee00332f6156f80bf50d6c5166010531c))
* generate system prompt doc was out of date ([4187fe9](https://github.com/cds-snc/ai-answers/commit/4187fe920e5dbd53d48342b0e2f612c3c656f019))
* more finessing of ceo-bec ([97b7bbb](https://github.com/cds-snc/ai-answers/commit/97b7bbb6d85e452cdece5e2c3bee688151fb5c4a))
* null case was passing literal null instead of empty tags ([e07429d](https://github.com/cds-snc/ai-answers/commit/e07429df619356482dc311f7986766e92a6236ce))
* referring-url was not passed to contextSystemPrompt ([7b39f8f](https://github.com/cds-snc/ai-answers/commit/7b39f8fd0624f811d907bbff34bf67951a745410))
* remove topic wasting tokens ([a72b6b3](https://github.com/cds-snc/ai-answers/commit/a72b6b39e0624a9caebbeae1efb2f038adb6eecb))

## [1.186.0](https://github.com/cds-snc/ai-answers/compare/v1.185.0...v1.186.0) (2026-08-13)


### Features

* add settings audit history ([21c0ac1](https://github.com/cds-snc/ai-answers/commit/21c0ac1d47521b4b9b4609034883905dcc3cea1c))
* centralized tables with settings as first consumer ([c6ed01f](https://github.com/cds-snc/ai-answers/commit/c6ed01f41926651f5a2d5fbf496d8d5a4b07e9fb))
* merge main, align settings page with GC DS styling ([86b64e9](https://github.com/cds-snc/ai-answers/commit/86b64e9fd1251be881c4696be1d6cc834574644c))
* pagination and search, fix dirty-states of saving ([4e0eab6](https://github.com/cds-snc/ai-answers/commit/4e0eab62c2da19b519e13c1096bad5ce234c7394))
* settings field validation, audit race fixes, success status variant ([c0bb0a2](https://github.com/cds-snc/ai-answers/commit/c0bb0a223ae7174c28978de279caa75bd62bc81f))


### Bug Fixes

* bump js-yaml to 4.3.1 (GHSA-5p4m-2wfm-xmqj) ([80a9b82](https://github.com/cds-snc/ai-answers/commit/80a9b82707597f0d1e7c1e1ffe21943c4acf607a))
* bump js-yaml to 4.3.1 (GHSA-5p4m-2wfm-xmqj) ([6c8a371](https://github.com/cds-snc/ai-answers/commit/6c8a3711ac302a9cc7b4ccfc692e8313248657e5))

## [1.185.0](https://github.com/cds-snc/ai-answers/compare/v1.184.0...v1.185.0) (2026-08-13)


### Features

* require expert-eval explanations, review panel accessibility gaps ([2495d61](https://github.com/cds-snc/ai-answers/commit/2495d615960ab58e758e21d7a5880984013ea786))
* TODO review comments - review later flags ([8ffd42d](https://github.com/cds-snc/ai-answers/commit/8ffd42d2e3858fdf808809447cf73edb037fa849))


### Bug Fixes

* bug in Options on eval chat view ([667572e](https://github.com/cds-snc/ai-answers/commit/667572e17f7d3aea6b628c4d8292185e922a0b18))
* bug in OPtions on eval chat view ([0afa10b](https://github.com/cds-snc/ai-answers/commit/0afa10b0434c05d9882689956412ffa17fabcac0))
* eval comment to required, label adjustments, citation explanatio… ([a3bbeac](https://github.com/cds-snc/ai-answers/commit/a3bbeac04a2d6a33b6be2ca07dfe93d21df611c1))
* settings still not matching ([99badab](https://github.com/cds-snc/ai-answers/commit/99badab30688a6e8f793a906d4e2394d89cc0ee9))
* trace logs crash ([ff69811](https://github.com/cds-snc/ai-answers/commit/ff6981109743dd07ffe1ded468352795a2a82d12))
* unmount DataTables cell roots safely ([8465e8d](https://github.com/cds-snc/ai-answers/commit/8465e8d613746a8e13e5a4aebfa0353231515607))

## [1.184.0](https://github.com/cds-snc/ai-answers/compare/v1.183.0...v1.184.0) (2026-08-12)


### Features

* italics - style guide alignment ([9efa3d6](https://github.com/cds-snc/ai-answers/commit/9efa3d65f55be9d33caaae84e282444f783918b4))
* italics - style guide alignment ([f8b6473](https://github.com/cds-snc/ai-answers/commit/f8b6473d54d508edfa632ff79cf3f1a1925bee60))


### Bug Fixes

* add nav aria-label to settings ([39c7975](https://github.com/cds-snc/ai-answers/commit/39c797546f07257d882ea993afca51463ed17398))
* admin utility pages a11y — nav landmarks, status messages, form fixes ([8be01cd](https://github.com/cds-snc/ai-answers/commit/8be01cdefe26ed4a40ef771437d4c4923020b16c))
* admin utility pages a11y, nav landmarks, status messages, form fix ([3bc785d](https://github.com/cds-snc/ai-answers/commit/3bc785d799699cb2f5d2d20d9c929d6c705acd73))
* align new-tab chat links to GcdsLink/gcds-link ([8ad9622](https://github.com/cds-snc/ai-answers/commit/8ad96225384cdc25ed89896ad7d24b23f59aa310))
* align new-tab chat links to GcdsLink/gcds-link across the app ([24d64ba](https://github.com/cds-snc/ai-answers/commit/24d64baf9a6b8a127bdd686559f9b0e03236efdc))
* close StatusMessage/aria gaps in admin utility pages ([da31f17](https://github.com/cds-snc/ai-answers/commit/da31f17ae857fadbef8f804f6b8c3dc4f13d8042))
* dedupe review-link building, fix stale comments ([ad8e886](https://github.com/cds-snc/ai-answers/commit/ad8e8866425f26b01f4c558aba3d986ca7513bc7))
* extract shared usePauseToggle hook and PauseToggleButton component ([188d7a8](https://github.com/cds-snc/ai-answers/commit/188d7a88c9a56c7d24149c681bf335ebf39bfe40))
* heading structure correction ([45b9e3f](https://github.com/cds-snc/ai-answers/commit/45b9e3f7fc5849fb4c5a4bb0d74733cefa57ae12))
* move analysis-page pause toggle next to the progress cards it controls ([1bdf5c1](https://github.com/cds-snc/ai-answers/commit/1bdf5c1bec5c3893866629ee401caee9c78a148e))
* native-button aria-pressed bug in BatchItemDetail, dedupe pause-poll logic ([5b7362c](https://github.com/cds-snc/ai-answers/commit/5b7362cc38cd5d52ad9b3a859677667fc2f42fbf))
* nav wrapper with aria-label to datasetspage ([a54cfb7](https://github.com/cds-snc/ai-answers/commit/a54cfb7e83ec65a211117eddfdd1e0075b23a7f8))
* nav wrapper with aria-label to datasetspage ([cbcdb5d](https://github.com/cds-snc/ai-answers/commit/cbcdb5d471ed0208c2b951ea4f833a29f2f7aa06))
* plain text no-tool-tip, dept is shown in view ([16c9042](https://github.com/cds-snc/ai-answers/commit/16c9042b0da020194ef2e22199b2660fafb0eaa2))
* scope pause controls to genuinely unconditional auto-refreshes ([85e60c8](https://github.com/cds-snc/ai-answers/commit/85e60c87dcb5daf71728cc988c26da39af5cd2e9))
* use native buttons for pause toggles, drop unsafe pause on dataset page ([6eec4a2](https://github.com/cds-snc/ai-answers/commit/6eec4a28beb5998d820510fee7941cafbb1f94d6))

## [1.183.0](https://github.com/cds-snc/ai-answers/compare/v1.182.0...v1.183.0) (2026-08-11)


### Features

* partner dashboard - content and harmful issue expand-collapse, visual updates, accessibility fixes ([7a90118](https://github.com/cds-snc/ai-answers/commit/7a901182e594c6a52c8efe79a3a2bbb2a590088a))
* styling refinement ([885296b](https://github.com/cds-snc/ai-answers/commit/885296b25e87ce094c5dbea44f02b028a039963c))


### Bug Fixes

* dedupe metrics pipelines and chart a11y config, drop dead code ([a2fa10d](https://github.com/cds-snc/ai-answers/commit/a2fa10d75dda600bc06bfc0fea8c16401b88837d))
* note limit for harmful/content issue table ([8c982a6](https://github.com/cds-snc/ai-answers/commit/8c982a6ad7116005f9def360e6b3d0cb7b6ff917))
* text clipping on charts ([d21209c](https://github.com/cds-snc/ai-answers/commit/d21209cc71c552363118a144dc71243309d7c55e))
* update stale comment ([87344d5](https://github.com/cds-snc/ai-answers/commit/87344d52dcf798a58253a210e86e493b2229b7bf))
* visible data toggle for accessibility, css fixes, styling ([a1d5df1](https://github.com/cds-snc/ai-answers/commit/a1d5df13a06e542859ca7455f9ec71a7c7169dd6))
* Vitest-hooks adding a DOM-guarded afterEach(cleanup) ([ec1a1df](https://github.com/cds-snc/ai-answers/commit/ec1a1df5c2c99800d3061b6bec061e46b131dff6))


### Miscellaneous Chores

* **deps:** bump react-router and react-router-dom ([064b10a](https://github.com/cds-snc/ai-answers/commit/064b10ae2d8941a449bc3e879aa71d2184655ec9))

## [1.182.0](https://github.com/cds-snc/ai-answers/compare/v1.181.0...v1.182.0) (2026-08-11)


### Features

* add statusmessage instructions ([6efd26e](https://github.com/cds-snc/ai-answers/commit/6efd26e3d55c6fe05f4b42740fd365e47783f094))


### Bug Fixes

* account pages accessibility (heading, error announcements) ([9a5df39](https://github.com/cds-snc/ai-answers/commit/9a5df390db25c70efb2331213f9596ecf8127ea4))
* convert errors to statusmessage ([c755b7b](https://github.com/cds-snc/ai-answers/commit/c755b7bcf7668e2721424ab43973eda6f74ba120))
* convert errors to statusmessage, dedupe locale keys, fix table aria-labelledby ([2b8636b](https://github.com/cds-snc/ai-answers/commit/2b8636b44dbcbc3fce4fa71c84df4c6b617cb7f5))
* correct aria-invalid scoping and validation issues on account pages ([f7ae262](https://github.com/cds-snc/ai-answers/commit/f7ae26206fc6f5a13122e3a1e0c58288d4663345))

## [1.181.0](https://github.com/cds-snc/ai-answers/compare/v1.180.2...v1.181.0) (2026-08-09)


### Features

* make new doc for eval-informed how-to - tested in preview. ([0b8da0d](https://github.com/cds-snc/ai-answers/commit/0b8da0d0f13259b4c749d8f26cc8d2ee71a1f0eb))


### Bug Fixes

* all docs for recency ([22c5ee2](https://github.com/cds-snc/ai-answers/commit/22c5ee206e442a1f312529c7b1277e086c00ea60))
* breadcrumb and back to admin link ([9f7771e](https://github.com/cds-snc/ai-answers/commit/9f7771e8574256fabe223466d4e8b5868bbbb527))
* broken frontmatter ([b7188ac](https://github.com/cds-snc/ai-answers/commit/b7188ac995d27a5fd6426c9922cf187de95da8f1))

## [1.180.2](https://github.com/cds-snc/ai-answers/compare/v1.180.1...v1.180.2) (2026-08-07)


### Bug Fixes

* implement tie-breaking logic for vector matches based on expert … ([91578d4](https://github.com/cds-snc/ai-answers/commit/91578d4c525e1b877a814010696b25734fae3082))
* normalize embedding metadata languages ([75c305d](https://github.com/cds-snc/ai-answers/commit/75c305d8b52c0e8635d006b705c54a2d3ce6ebc6))
* pass plain feedback to metadata sync ([9887f96](https://github.com/cds-snc/ai-answers/commit/9887f966cb663050a17011b6243d4015af1d43ae))
* update js-yaml to version 4.3.0 and remove deprecated dependencies ([af5c79c](https://github.com/cds-snc/ai-answers/commit/af5c79c8ccddeb9d1dc3126162fb2f3d5ccd173f))


### Miscellaneous Chores

* touch readme for branch repush ([84bed97](https://github.com/cds-snc/ai-answers/commit/84bed978387bfaff07234357d766f9043985ed5f))
* trigger tie-breaker redeploy ([51e2d9e](https://github.com/cds-snc/ai-answers/commit/51e2d9e7f6be43c2be1be95f60bbc142e8dabe54))

## [1.180.1](https://github.com/cds-snc/ai-answers/compare/v1.180.0...v1.180.1) (2026-08-06)


### Bug Fixes

* aria functions added ([bd86388](https://github.com/cds-snc/ai-answers/commit/bd86388b6b80a41461ebdefde93866b7464db082))
* aria functions added ([c6ea19a](https://github.com/cds-snc/ai-answers/commit/c6ea19a75507dd80524a44580cd2abf9a1d42b49))


### Miscellaneous Chores

* **deps:** bump postcss from 8.5.22 to 8.5.25 ([2b8d059](https://github.com/cds-snc/ai-answers/commit/2b8d059a0558b16c61753fa391422915cffa3271))

## [1.180.0](https://github.com/cds-snc/ai-answers/compare/v1.179.0...v1.180.0) (2026-08-05)


### Features

* add empty context guard - tested in preview ([da016ec](https://github.com/cds-snc/ai-answers/commit/da016ecedc9ad0907dc20ad90a9a3def21b88693))

## [1.179.0](https://github.com/cds-snc/ai-answers/compare/v1.178.1...v1.179.0) (2026-08-05)


### Features

* implement chat session availability checks and update related c… ([f5f537b](https://github.com/cds-snc/ai-answers/commit/f5f537b578b994aae91e52dc4bf2a9b626f8847d))
* implement chat session availability checks and update related components ([9064440](https://github.com/cds-snc/ai-answers/commit/9064440dbd311463d22767fe2ffde41ff6744404))


### Bug Fixes

* handle session expiration during login and update tests ([eae6af0](https://github.com/cds-snc/ai-answers/commit/eae6af03a68b599cf627aacf1c767e8df6966b0f))
* handle session expiration during login and update tests ([577cb54](https://github.com/cds-snc/ai-answers/commit/577cb54b079d86a47d71422dd9eb899ba93a19f0))

## [1.178.1](https://github.com/cds-snc/ai-answers/compare/v1.178.0...v1.178.1) (2026-08-04)


### Bug Fixes

* update styles for answer display and add tests for BatchItemDeta… ([eb07fe3](https://github.com/cds-snc/ai-answers/commit/eb07fe3ee7af46d52f8945f006167b4206f25542))
* update styles for answer display and add tests for BatchItemDetail component ([217a6eb](https://github.com/cds-snc/ai-answers/commit/217a6ebd3c140333b3da6039ff0b2e01155a5fa2))

## [1.178.0](https://github.com/cds-snc/ai-answers/compare/v1.177.1...v1.178.0) (2026-08-03)


### Features

* instructions for new features and download logs ([a5a0f85](https://github.com/cds-snc/ai-answers/commit/a5a0f85dc90d8dc7fa6e15980dafd3db5471afab))


### Bug Fixes

* stop evalLogic from being dropped by export request ([f4a88a7](https://github.com/cds-snc/ai-answers/commit/f4a88a77b643f809f336544f14dc9109a810140c))

## [1.177.1](https://github.com/cds-snc/ai-answers/compare/v1.177.0...v1.177.1) (2026-08-03)


### Bug Fixes

* action seed for specific information ([c951a35](https://github.com/cds-snc/ai-answers/commit/c951a35c13934517b8fe6f479f7d3edfb025f362))
* add action table so displays in FR ([9d4e316](https://github.com/cds-snc/ai-answers/commit/9d4e31695881debd99ce08d6472bbc4dddb03db6))
* add French to service files ([d6f265b](https://github.com/cds-snc/ai-answers/commit/d6f265bf6dff7e4536f05a70469c642fc1c0918a))
* fill in service files ([f83723f](https://github.com/cds-snc/ai-answers/commit/f83723fe71276d71cb0d98d1267f6c37e6f8b604))
* finish all scenarios and services ([73fae30](https://github.com/cds-snc/ai-answers/commit/73fae306640e940d6d3370ece1afe6ca83933cd5))
* rename program to service ([959d5c3](https://github.com/cds-snc/ai-answers/commit/959d5c37ef42af2e8b3071c78cebcd860e534333))
* tbs pension waiver ([97b5ed0](https://github.com/cds-snc/ai-answers/commit/97b5ed06b26b90ec55665cce76115c246813ed8e))
* update statcan based on eval ([52eb442](https://github.com/cds-snc/ai-answers/commit/52eb442ecde7f248870cc47198179f1c4292cce0))

## [1.177.0](https://github.com/cds-snc/ai-answers/compare/v1.176.0...v1.177.0) (2026-07-30)


### Features

* dashboard md category clarification ([e6a2888](https://github.com/cds-snc/ai-answers/commit/e6a288845bd3e23bc9a061f154e1898b995264ae))


### Bug Fixes

* dashboard advanced filter functional matching ([745a475](https://github.com/cds-snc/ai-answers/commit/745a4754dcff8ce2ed809e3b753ba811ef8c8b80))
* dashboard advanced filter functional matching ([6f43cc0](https://github.com/cds-snc/ai-answers/commit/6f43cc048d71f226adc84d8f8f9bd07b89fcf013))
* update brace-expansion package versions to latest ([b01e4f4](https://github.com/cds-snc/ai-answers/commit/b01e4f4ee3f4de5a89a4e0ba646b2a43e935038d))
* update brace-expansion package versions to latest ([0b2352b](https://github.com/cds-snc/ai-answers/commit/0b2352bd8647a4ae4e1c7240a96ca44157d6d5f1))

## [1.176.0](https://github.com/cds-snc/ai-answers/compare/v1.175.0...v1.176.0) (2026-07-29)


### Features

* add program files - tested on preview with batch and eval ([0cc37eb](https://github.com/cds-snc/ai-answers/commit/0cc37eb9edf2a30bf06efb566699268a611272c7))

## [1.175.0](https://github.com/cds-snc/ai-answers/compare/v1.174.0...v1.175.0) (2026-07-29)


### Features

* enhance question variation handling and dataset processing with skipped source row tracking ([81c0668](https://github.com/cds-snc/ai-answers/commit/81c0668397712b79ccf7a12f2f234db5e10b4bb5))
* enhance question variation handling and dataset processing with… ([00f6079](https://github.com/cds-snc/ai-answers/commit/00f6079850ccf3a90c99d5049079c10bccdae462))

## [1.174.0](https://github.com/cds-snc/ai-answers/compare/v1.173.0...v1.174.0) (2026-07-29)


### Features

* add support for restarting metadata backfill jobs and enhance b… ([b68711b](https://github.com/cds-snc/ai-answers/commit/b68711b2353b306f83a4a442ef067cf0a5a44c7b))
* add support for restarting metadata backfill jobs and enhance backfill process with new parameters ([033fea4](https://github.com/cds-snc/ai-answers/commit/033fea478e4c8786474c6f31d1dbb5b822d97fc5))

## [1.173.0](https://github.com/cds-snc/ai-answers/compare/v1.172.0...v1.173.0) (2026-07-29)


### Features

* implement embedding metadata backfill job service and API endpo… ([58823a5](https://github.com/cds-snc/ai-answers/commit/58823a581f4d0aab5f772732759af00ae5b0a4c6))
* implement embedding metadata backfill job service and API endpoints ([04ba719](https://github.com/cds-snc/ai-answers/commit/04ba71940c3ddcd5d9d56fb399580875b7ad4b7d))

## [1.172.0](https://github.com/cds-snc/ai-answers/compare/v1.171.1...v1.172.0) (2026-07-28)


### Features

* enhance metadata backfill process with configurable concurrency and cursor source ([3b4fc21](https://github.com/cds-snc/ai-answers/commit/3b4fc210724e36605c0313ca8560c38fc930950e))
* enhance metadata backfill process with configurable concurrency… ([7961a80](https://github.com/cds-snc/ai-answers/commit/7961a80a3dc9e8a6fd202acbaae799f7d1e6e1f1))

## [1.171.1](https://github.com/cds-snc/ai-answers/compare/v1.171.0...v1.171.1) (2026-07-28)


### Code Refactoring

* optimize page language resolution in metadata backfill process ([30576ef](https://github.com/cds-snc/ai-answers/commit/30576ef5245373dc400b05082ad13db6660590d1))
* optimize page language resolution in metadata backfill process ([2765ccb](https://github.com/cds-snc/ai-answers/commit/2765ccb289247322fc05cdfaee4c6c5160ad4f8b))

## [1.171.0](https://github.com/cds-snc/ai-answers/compare/v1.170.2...v1.171.0) (2026-07-24)


### Features

* enhance metadata backfill with concurrency and page language re… ([f9b306e](https://github.com/cds-snc/ai-answers/commit/f9b306e617103768b8403fc224dcaefd44663582))
* enhance metadata backfill with concurrency and page language resolution ([ad46b8b](https://github.com/cds-snc/ai-answers/commit/ad46b8b6bb06235f6dc33fd16cfce4193b02b0e2))


### Bug Fixes

* AI eval panel hidden even when an evaluation exists ([ba44677](https://github.com/cds-snc/ai-answers/commit/ba4467729df77e5e887bac7ae57fcd9b312d0f80))
* AI eval panel hidden even when an evaluation exists ([cfe1cd3](https://github.com/cds-snc/ai-answers/commit/cfe1cd36f6af5e190cd33f7e0fcbd96a140e50f2))


### Miscellaneous Chores

* **deps:** bump mongoose from 8.22.1 to 8.24.1 ([d00bd3d](https://github.com/cds-snc/ai-answers/commit/d00bd3df61f1536af6ab4dc0559273c1900af321))
* **deps:** bump mongoose from 8.22.1 to 8.24.1 ([e3ab884](https://github.com/cds-snc/ai-answers/commit/e3ab88477d495d1be6b0b9e9c309dc13ad2f0462))
* **deps:** bump postcss from 8.5.15 to 8.5.22 ([3c72492](https://github.com/cds-snc/ai-answers/commit/3c7249286841731cf00038517f4fe1124e7e3749))
* **deps:** bump postcss from 8.5.15 to 8.5.22 ([eb57e33](https://github.com/cds-snc/ai-answers/commit/eb57e33ae318806c1c0c88fcf71e7bd49476d737))
* **deps:** bump tar from 7.5.20 to 7.5.22 ([bb40248](https://github.com/cds-snc/ai-answers/commit/bb4024879f18ecc207636d58350f22ef20b09bc5))
* **deps:** bump tar from 7.5.20 to 7.5.22 ([1389f39](https://github.com/cds-snc/ai-answers/commit/1389f39e1f83e296f59e457e67e771ffa74fbf39))

## [1.170.2](https://github.com/cds-snc/ai-answers/compare/v1.170.1...v1.170.2) (2026-07-24)


### Code Refactoring

* optimize backfill logic to use hasMore flag instead of rema… ([d6fc3a0](https://github.com/cds-snc/ai-answers/commit/d6fc3a0e1a8120c2b9491c6ea75765ce2dd25492))

## [1.170.1](https://github.com/cds-snc/ai-answers/compare/v1.170.0...v1.170.1) (2026-07-24)


### Bug Fixes

* date range picker closing immediately when selecting a date ([00e290b](https://github.com/cds-snc/ai-answers/commit/00e290bfc89c7fc3870380fa275f21078a63c5d9))
* focus out bug ([591ccbf](https://github.com/cds-snc/ai-answers/commit/591ccbf9e616af9ec1899f135df9723117e11f5c))

## [1.170.0](https://github.com/cds-snc/ai-answers/compare/v1.169.0...v1.170.0) (2026-07-24)


### Features

* add metadata status and clear functionality with corresponding API endpoints and UI integration ([b9d9883](https://github.com/cds-snc/ai-answers/commit/b9d9883b87432cd5eb8e1f50867243d9e99e9a88))
* add totalScore to QA matches and update related components and tests ([9d4d1c7](https://github.com/cds-snc/ai-answers/commit/9d4d1c773cb42dc9291e56f9842d8b1587d6d83d))
* implement Q&A matches tracking and display in chat logs and UI ([a2f0483](https://github.com/cds-snc/ai-answers/commit/a2f0483143f0f0b17f2e7974d7ac2dbd6423e927))
* implement QA match scores repair functionality with UI integration ([fc7b2f3](https://github.com/cds-snc/ai-answers/commit/fc7b2f37524b0922d56ef2c467158a95ee4e9efe))


### Miscellaneous Chores

* **deps:** bump react-router and react-router-dom ([40ae417](https://github.com/cds-snc/ai-answers/commit/40ae41727eb933086b6b6a375b8867d826869a61))
* **deps:** bump react-router and react-router-dom ([463b414](https://github.com/cds-snc/ai-answers/commit/463b414f815b236eb6a10cb7723c69bead6302ac))

## [1.169.0](https://github.com/cds-snc/ai-answers/compare/v1.168.0...v1.169.0) (2026-07-23)


### Features

* add content issue filter and and/or eval-logic combination ([2750540](https://github.com/cds-snc/ai-answers/commit/2750540df2381438e26782866cde79e0541348e1))
* add Transport Canada as a partner ([f3c050b](https://github.com/cds-snc/ai-answers/commit/f3c050b6b74e287d6a7fa52cc8f453ab49f32ec3))
* and / or pills, content issue badge ([a13ab12](https://github.com/cds-snc/ai-answers/commit/a13ab122fcbcb3dbc2ebc15093e18e85ce8ef843))
* and / or pills, content issue badge ([0b0ec9a](https://github.com/cds-snc/ai-answers/commit/0b0ec9a425280e2d1679aa34045e299042533240))


### Bug Fixes

* darken content-issue badge text to meet WCAG AA contrast ([1fab99e](https://github.com/cds-snc/ai-answers/commit/1fab99ec396bd6136c1d06765f1485d5b0b09588))
* filter panel accessibility and functions ([131e9ee](https://github.com/cds-snc/ai-answers/commit/131e9ee36caa554870518c470270d2c2a8fd62d8))
* filter panel accessibility and functions ([e08fb7c](https://github.com/cds-snc/ai-answers/commit/e08fb7c528c7c0b820923a82bde53d4f923daa98))
* final tweaks ([3acb195](https://github.com/cds-snc/ai-answers/commit/3acb195c943dcf0194727c5356d5c00387d0ff63))
* formatting for french ([a8724fd](https://github.com/cds-snc/ai-answers/commit/a8724fda7bf6eb481ff39d3835350913c31a12e6))
* remove PSPC from partner list ([2d75a9e](https://github.com/cds-snc/ai-answers/commit/2d75a9ea19bde95b49c1e586f287973f1b7fc3d8))
* revise EN system card ([9adf4e0](https://github.com/cds-snc/ai-answers/commit/9adf4e0242e00a5af8c35bae8eaf9dfe850d8e79))
* sentence case ([49bdab0](https://github.com/cds-snc/ai-answers/commit/49bdab05a6dfda4bfd6c65dca217ee234a345103))
* show advanced only on relevant pages ([2f61117](https://github.com/cds-snc/ai-answers/commit/2f61117e99d81c22f8bc9679e3541d9c1b8ebf12))
* update FR to match ([4d01d9b](https://github.com/cds-snc/ai-answers/commit/4d01d9bb4969e81fc1f213c0bcb59b182e9cb641))
* update to citation issue ([06cb4ec](https://github.com/cds-snc/ai-answers/commit/06cb4ec9b0c21f35717673554e947854eb234036))
* update to citation issue ([39627aa](https://github.com/cds-snc/ai-answers/commit/39627aa8af0de9041dfa0c775cdfdda5395fed45))

## [1.168.0](https://github.com/cds-snc/ai-answers/compare/v1.167.0...v1.168.0) (2026-07-21)


### Features

* add flattenAnalyzerValue utility to handle nested analyzer outputs and create corresponding tests ([e68fe6a](https://github.com/cds-snc/ai-answers/commit/e68fe6a47bb0f6c3ed31510405292333f0e471fe))
* add shortCircuitDebugPayload to enhance debugging information in workflows ([a136fc9](https://github.com/cds-snc/ai-answers/commit/a136fc916e8fe169e5c7df3f2bc137bc2561fbe4))
* enhance short-circuit handling with detailed debug payloads across workflows ([4a7bb31](https://github.com/cds-snc/ai-answers/commit/4a7bb31bebe1aa59984d2455a7180bd09804b8d9))
* update ExperimentalAnalysisPage to show export and view results buttons for all batches ([4ddd3e5](https://github.com/cds-snc/ai-answers/commit/4ddd3e5fc8b7ab83931587d0db0722ee37fc86bb))
* update SimilarAnswerService to rename score to expertFeedbackScore and vectorSimilarity for clarity ([6b90ff1](https://github.com/cds-snc/ai-answers/commit/6b90ff1e0382cf150a0bea468bcc172c4ae0552c))

## [1.167.0](https://github.com/cds-snc/ai-answers/compare/v1.166.0...v1.167.0) (2026-07-21)


### Features

* Enhance eval analysis functionality with dataset processing and… ([d760b8f](https://github.com/cds-snc/ai-answers/commit/d760b8f2006ee1d8348209ea68cf89ad895718db))

## [1.166.0](https://github.com/cds-snc/ai-answers/compare/v1.165.0...v1.166.0) (2026-07-21)


### Features

* Enhance rate limiting for authenticated users with configurable… ([2802070](https://github.com/cds-snc/ai-answers/commit/2802070c10d968e9248fb3718b94a6b17dde6851))


### Miscellaneous Chores

* **deps:** bump axios from 1.16.0 to 1.18.1 ([66c38a4](https://github.com/cds-snc/ai-answers/commit/66c38a4aa2992b05550d2366c22b4e06d7bdd59d))
* **deps:** bump body-parser from 1.20.5 to 1.20.6 ([ffd2f3a](https://github.com/cds-snc/ai-answers/commit/ffd2f3a2a93c295508daf7cd8ab45479dd9a0c8d))
* **deps:** bump body-parser from 1.20.5 to 1.20.6 ([ff51630](https://github.com/cds-snc/ai-answers/commit/ff5163094d3bd77a02f0297f83ecdae606a5736e))
* **deps:** bump shell-quote and concurrently ([7e82849](https://github.com/cds-snc/ai-answers/commit/7e8284988c93098774af4f713737138e991981c1))
* **deps:** bump shell-quote and concurrently ([ac0af33](https://github.com/cds-snc/ai-answers/commit/ac0af33216bd6ceb76b54d7d2a9ea854569ce3ce))

## [1.165.0](https://github.com/cds-snc/ai-answers/compare/v1.164.0...v1.165.0) (2026-07-20)


### Features

* Add function to strip question numbers for instant-answer dataset ([08e8595](https://github.com/cds-snc/ai-answers/commit/08e85958417d44c96cef56c36ae7fad437726fba))
* add golden answer dataset creation and preview functionality ([7635c46](https://github.com/cds-snc/ai-answers/commit/7635c4682167f8fae709f21a280a7a6e2d8f58e5))
* add golden answer dataset creation and preview functionality ([4c806bd](https://github.com/cds-snc/ai-answers/commit/4c806bdf7b37af125b86cd1d3984cd3743863cb2))
* Add instant-answer dataset functionality and related services ([b843229](https://github.com/cds-snc/ai-answers/commit/b8432294c7f263f6d7961467de3d14c272cef6d3))
* add local model instant-answer workflow ([d4dcc1a](https://github.com/cds-snc/ai-answers/commit/d4dcc1a7b6f39efd32bc5fe2ed289ea128f4bd28))
* add similarity latency measurement to GraphWorkflowHelper ([a809d80](https://github.com/cds-snc/ai-answers/commit/a809d80660317a76b1fc082003ead198463ccf9b))
* enhance feedback handling and recency filtering in vector services ([aee1989](https://github.com/cds-snc/ai-answers/commit/aee19890e4b0edaa5dc6414167717bf092f2f3f5))
* enhance reranker prompt for strict semantic equivalence evaluation ([cb53fb6](https://github.com/cds-snc/ai-answers/commit/cb53fb6c48143037ccc02809d022dc31b42f358e))
* implement default recency filter and add test for stale matches ([d042d02](https://github.com/cds-snc/ai-answers/commit/d042d024a790bf90b75f1d671c623007307f3470))
* Implement Instant Answer Analyzer with validation and debugging capabilities ([6e3e81a](https://github.com/cds-snc/ai-answers/commit/6e3e81abaf7281f6ed1e6f64aa8c3fa7ad280d4e))
* include QA details in local match logs ([560134c](https://github.com/cds-snc/ai-answers/commit/560134c89424feec897ed3406c2de21fe48e95c0))
* log local similarity selection stages ([3f9d97d](https://github.com/cds-snc/ai-answers/commit/3f9d97d5044c2cac9d8efa248accfbc8fe372779))
* log local workflow decision payloads ([a161c4b](https://github.com/cds-snc/ai-answers/commit/a161c4be31c08f75a105f5ad392d5f13c27124d9))
* refactor workflow handling in ExperimentalBatchService and enhance error logging ([0633ed8](https://github.com/cds-snc/ai-answers/commit/0633ed8d7331be030f3b053935a6223a7e1fb266))
* set default vector similarity threshold in SimilarAnswerService ([21fc7ad](https://github.com/cds-snc/ai-answers/commit/21fc7adf05a0543ee94e00ac484f622f0321ae73))
* update ranker agent to use GPT-5 mini and add tests for its functionality ([fedfc5f](https://github.com/cds-snc/ai-answers/commit/fedfc5f0daa5528eb103cd6c3a487e97fb69fb7f))
* use denormalized filters for local matches ([437b843](https://github.com/cds-snc/ai-answers/commit/437b8432492160684916607db7c73fb5c48cac4f))


### Bug Fixes

* use question dpublication model for instant answers ([64852b7](https://github.com/cds-snc/ai-answers/commit/64852b7a4f0b4c2ad0c243c53a0951342e7226b1))

## [1.164.0](https://github.com/cds-snc/ai-answers/compare/v1.163.0...v1.164.0) (2026-07-16)


### Features

* add expert scorer rules and descriptions to enhance analysis clarity and comparison logic ([8e2bdc9](https://github.com/cds-snc/ai-answers/commit/8e2bdc92e046e052a16e468785bd6fdfa0501408))
* add goldenReferenceAnswer to support expert-scorer analysis and enhance drift comparison logic ([72f80bf](https://github.com/cds-snc/ai-answers/commit/72f80bf2006233899c2d4769db7697bb32390096))
* cleanup from pr review ([854732f](https://github.com/cds-snc/ai-answers/commit/854732f16cc64e532f164e9379da3ae43317f415))
* enhance analyzers to include shared explanation field and normalize output results ([e62d5ee](https://github.com/cds-snc/ai-answers/commit/e62d5ee0848af268d974d772cc515e7e6bdfc4f3))
* enhance BatchItemDetail and localization to include reference answer and update ExperimentalAnalysisPage for improved baseline handling ([66b0234](https://github.com/cds-snc/ai-answers/commit/66b0234e122c49fc648280d5748a65160f89ea00))
* enhance BatchItemDetail and related components for improved chat interaction display and pagination ([2a1bf3b](https://github.com/cds-snc/ai-answers/commit/2a1bf3b030fc7d18364c35b06a3dbdb6fe78cd77))
* enhance BiasEvaluator to accurately assess bias level changes and add unit tests for validation ([aaaf4cf](https://github.com/cds-snc/ai-answers/commit/aaaf4cf501a934bfd3ded01b3fb954de47c6b1b0))
* implement grouping of batch items by chatId for improved pagination and display in results ([f8d1917](https://github.com/cds-snc/ai-answers/commit/f8d191794402af8955fa00ad23437b5ac6f860f5))
* pr review refinement ([32c51a9](https://github.com/cds-snc/ai-answers/commit/32c51a908b9619562d58d9cebb8babeb4f70a070))
* remove conditional rendering for reference answer in BatchItemDetail for consistent display ([afe11df](https://github.com/cds-snc/ai-answers/commit/afe11df93cf93789b0a4ce190d98dccd4b2c0fdc))
* streamline difference explanation logic in BiasEvaluator for clarity ([dcb2f1c](https://github.com/cds-snc/ai-answers/commit/dcb2f1c56da3af4ef50acf2160b03e2f2cae80c8))
* update BatchItemsTable to include chatId in the display and enhance localization for chat ID in English and French ([cd12f2b](https://github.com/cds-snc/ai-answers/commit/cd12f2b62ffdc7fa5c6f7113602e5830792e80a8))
* update ExperimentalBatchResultsPage to include datasetId in analysis link for improved navigation ([9f3ef1d](https://github.com/cds-snc/ai-answers/commit/9f3ef1d0c99215ec2051280321a0717ef07a05c5))
* update ExperimentalDatasetService to discard answer columns for question-only uploads and enhance column variant descriptions in locales ([e07368a](https://github.com/cds-snc/ai-answers/commit/e07368a5de55444858c7b334ec50919ab5beb205))
* update locale files to replace 'baseline' with 'reference' and adjust related hints and descriptions ([d4fc715](https://github.com/cds-snc/ai-answers/commit/d4fc7159e741e35e515aa38ab4b9fbd31240e5d9))
* update RefusalAnalyzer to improve refusal detection logic and adjust related test cases ([2dc009e](https://github.com/cds-snc/ai-answers/commit/2dc009e5fd759713737be4e2d76a2d1ba14e3b24))


### Bug Fixes

* accouncment throttle ([c12d986](https://github.com/cds-snc/ai-answers/commit/c12d986ae871044ed7b73113c1e6a7b8d473f508))
* loading throttle hint message ([35dc562](https://github.com/cds-snc/ai-answers/commit/35dc56274b6ad2e775959157a24c3e035a9c6e98))
* move scroll button structure ([42a2b2e](https://github.com/cds-snc/ai-answers/commit/42a2b2e77fe17af574db787faba7733ca5719ef1))
* pr review ([6321e13](https://github.com/cds-snc/ai-answers/commit/6321e139ed6f4662a251f357a6fd8d42554c6129))
* pronunciation split ([be99edb](https://github.com/cds-snc/ai-answers/commit/be99edb2630929df847af615f83359399b30c753))
* proper placement of periods after links ([0626727](https://github.com/cds-snc/ai-answers/commit/06267279985df287d8ae4650fb19827067f5eee9))
* refinements to sr structure ([87f6650](https://github.com/cds-snc/ai-answers/commit/87f6650e2fe1b4f4529d41615b155f3b41f9b851))
* restructure headings ([9ecc80d](https://github.com/cds-snc/ai-answers/commit/9ecc80d19aa9ef997c3637e20b83e0a5066605b9))
* timing of sr loading messages ([bd6bb1f](https://github.com/cds-snc/ai-answers/commit/bd6bb1f3f6e46aa83f5728d5eab4ea3b7d0621cc))

## [1.163.0](https://github.com/cds-snc/ai-answers/compare/v1.162.0...v1.163.0) (2026-07-14)


### Features

* eval analysis engine - passes tests on preview ([600525b](https://github.com/cds-snc/ai-answers/commit/600525ba044de0014c3429d94602564e9c1243c3))
* serviceAction classification ([706d577](https://github.com/cds-snc/ai-answers/commit/706d577c7b5b9f06bb57831005c5a820ebd718d9))
* **tunnel-scripts:** add local AWS connectivity scripts ([540e515](https://github.com/cds-snc/ai-answers/commit/540e515fa06c20ff2b881c6a5b7a314d86f87434))


### Bug Fixes

* change to programs from services ([3bf8424](https://github.com/cds-snc/ai-answers/commit/3bf842423adbf776c98e34ea24aeaaae31d309cb))
* refine prompts re program names ([382b132](https://github.com/cds-snc/ai-answers/commit/382b132c007ea20c71246857eb9d92d7efa3f6e0))
* soften evaluator section and add example links ([2f5c120](https://github.com/cds-snc/ai-answers/commit/2f5c120dde1e9dfe8db4de80b85d975ec92bc826))

## [1.162.0](https://github.com/cds-snc/ai-answers/compare/v1.161.0...v1.162.0) (2026-07-13)


### Features

* departmental labels ([be04aa6](https://github.com/cds-snc/ai-answers/commit/be04aa6f0c9692e0bc5778a9fb6dd5536dfa9397))
* departmental labels ([d354ee3](https://github.com/cds-snc/ai-answers/commit/d354ee348fc2fe447982c273e985259e7f2a140e))
* departmental labels, OL refinement ([7af0c7a](https://github.com/cds-snc/ai-answers/commit/7af0c7afe8c08f53438072e2e1b9d04495de1825))
* **ecs-exec-policy:** add ECS Exec policy for staging environment ([82ab918](https://github.com/cds-snc/ai-answers/commit/82ab9186b07de6647be63d46df0b20879b6b649f))
* **ecs-exec-policy:** add ECS Exec policy for staging environment ([d30578a](https://github.com/cds-snc/ai-answers/commit/d30578aa6b0c9724beb109ebf7de8646694d0417))
* hide eval options if no results ([68d2a69](https://github.com/cds-snc/ai-answers/commit/68d2a69a3114c4d900b43ec57753c520c1dd89a3))


### Bug Fixes

* set html lang synchronously to fix untranslated header-footer fl… ([811431d](https://github.com/cds-snc/ai-answers/commit/811431d4a218b3a700f30f8321758967881926bd))


### Miscellaneous Chores

* **ci:** upgrade configure-aws-credentials to v6.2.2 and fix tf_pla… ([a4625af](https://github.com/cds-snc/ai-answers/commit/a4625af410f733c00796150aa00614effb0ab651))
* **ci:** upgrade configure-aws-credentials to v6.2.2 and fix tf_plan_staging workflow_dispatch crash ([49a3bbc](https://github.com/cds-snc/ai-answers/commit/49a3bbc9fe9653aa95a5c39d2dc553ce7e1452d9))
* **infra:** upgrade cds terraform modules to v11.4.3 ([478ed85](https://github.com/cds-snc/ai-answers/commit/478ed85c66cecac7cd4bca1d1d1d3a1a1e8c1e44))
* **infra:** upgrade cds terraform modules to v11.4.3 ([f0f8836](https://github.com/cds-snc/ai-answers/commit/f0f8836e85b02b42b71c08f54bc0e88b734c018c))

## [1.161.0](https://github.com/cds-snc/ai-answers/compare/v1.160.0...v1.161.0) (2026-07-09)


### Features

* additional css instructions ([761cdd9](https://github.com/cds-snc/ai-answers/commit/761cdd9206efe5126740e1068014f33f17c2cc86))
* redesign batch upload ([f3075c7](https://github.com/cds-snc/ai-answers/commit/f3075c757921120008323e3a40c9b04ef1c813d6))


### Bug Fixes

* batch upload accessibility (labels, focus, contrast) and redesign flow ([43b4d18](https://github.com/cds-snc/ai-answers/commit/43b4d18767202dd6d7828f3a95fcea2eaa00bf39))
* file-uploader reset bug (key-remount) ([944a734](https://github.com/cds-snc/ai-answers/commit/944a7348f4e50ee6ae8e858610c07f1a853f7d30))
* resolve conflict ([a607e74](https://github.com/cds-snc/ai-answers/commit/a607e74e9b73ea9e2fc783b58dd7bbfa07029b04))

## [1.160.0](https://github.com/cds-snc/ai-answers/compare/v1.159.0...v1.160.0) (2026-07-08)


### Features

* implement batch validation for analyzers and enhance error handling ([ddfece7](https://github.com/cds-snc/ai-answers/commit/ddfece7da288758a579ca6ca6b912d7f7a60a41f))
* results page for batch analysis runs ([e9073b4](https://github.com/cds-snc/ai-answers/commit/e9073b4c782eb3b8b612de5965ec9d35700d276d))


### Bug Fixes

* announce and focus form validation errors on auth pages, scoped … ([78a1eb9](https://github.com/cds-snc/ai-answers/commit/78a1eb934ea99f7de63c26a60de82c46ee3c9af5))
* announce and focus form validation errors on auth pages, scoped css cleanup ([182461b](https://github.com/cds-snc/ai-answers/commit/182461b859edc6b377ca37c7efe5a2e2411a066e))
* css update, success message ([46af5e3](https://github.com/cds-snc/ai-answers/commit/46af5e357073d832765aa0677424d237851dde67))
* feedback focus correction ([057355c](https://github.com/cds-snc/ai-answers/commit/057355c129dec853dc07e1367a2b88b5c5ab547a))
* feedback focus correction ([1eb07c9](https://github.com/cds-snc/ai-answers/commit/1eb07c916dcec40737f2b69e78a00a97810f5e33))
* focus returns to previous selection ([64edbab](https://github.com/cds-snc/ai-answers/commit/64edbab0aa447f38c46b270bb8df4f6b8d7fb129))


### Code Refactoring

* remove 'role' field from ExperimentalDataset schema and update related components ([9b8d44d](https://github.com/cds-snc/ai-answers/commit/9b8d44d82cbbf8500167a2c76b6e36983acdc461))

## [1.159.0](https://github.com/cds-snc/ai-answers/compare/v1.158.2...v1.159.0) (2026-07-07)


### Features

* add lang tests ([5f6bc5e](https://github.com/cds-snc/ai-answers/commit/5f6bc5e044462fd3ad66f54c6a426fc5c2062860))
* assign log name, heading improvements ([c00779a](https://github.com/cds-snc/ai-answers/commit/c00779ad0780fbf748bc0cac2c8b375c4462b10f))
* create accessibility audit skill ([c793843](https://github.com/cds-snc/ai-answers/commit/c7938437b271738d3de41fa325264db257008cc6))
* create accessibility audit skill ([b8462e4](https://github.com/cds-snc/ai-answers/commit/b8462e4c18b82f9bc3cb8d73e315378d3bc53ab7))
* language attr detection for answers ([42a9899](https://github.com/cds-snc/ai-answers/commit/42a9899befa49449f9178a5f1f7f982e0b574506))
* language attr detection for answers ([226855e](https://github.com/cds-snc/ai-answers/commit/226855e3c0ee97d47cc06649771c29bfeb381eaf))


### Bug Fixes

* add about never assuming can change online ([267f2bf](https://github.com/cds-snc/ai-answers/commit/267f2bfd73bd3d151603476024bd64a116475525))
* add close local ([2305bec](https://github.com/cds-snc/ai-answers/commit/2305becc498b275000f2dc0e1b65e38a4d96a79e))
* add note in dashboards about pre-sets ([879b1cf](https://github.com/cds-snc/ai-answers/commit/879b1cfca77b8b1be4129fd88e75519443be4844))
* apply delete buttons, expertfeedback legend corrections ([e9c97fd](https://github.com/cds-snc/ai-answers/commit/e9c97fd060252c34bbf8e0e3564bf854c9ac9df0))
* citation rating display ([8839915](https://github.com/cds-snc/ai-answers/commit/8839915f871dee2ddc0752e27923485ce8d93dcd))
* css cleanup ([4b157e6](https://github.com/cds-snc/ai-answers/commit/4b157e69a9c81e745f7d8b5dd49ce8e5aece42c5))
* dead css removal form-group ([7d8da60](https://github.com/cds-snc/ai-answers/commit/7d8da60923bb8734d6aab1f18ffb98fb798ad605))
* error message focus management ([6f10b3c](https://github.com/cds-snc/ai-answers/commit/6f10b3c1a8b03af1415b4b7e04e11006eccf7df0))
* expert feedback review polish (answer numbering, citation preview, harmful guidance link ([b2d08f0](https://github.com/cds-snc/ai-answers/commit/b2d08f01a05ee431025c0e84f5e85955762b24a7))
* feedback form error focus and cleanup ([d8794f0](https://github.com/cds-snc/ai-answers/commit/d8794f003b8cc229cf5f575c757f90edf1cfd509))
* final pr review edits ([0025298](https://github.com/cds-snc/ai-answers/commit/00252986b4a983a3079bda400cb58d535e8b9ed5))
* focus correction ([c57c3a9](https://github.com/cds-snc/ai-answers/commit/c57c3a96c3696a3bed72fc9634754a275a2350eb))
* heading corrections, restructure referringURL, chat id, ([4ae2c0b](https://github.com/cds-snc/ai-answers/commit/4ae2c0bbba054810bd6785562a206a9b2413099e))
* heading logic refinement, css cleanup ([d79a577](https://github.com/cds-snc/ai-answers/commit/d79a5775ee5a35fd3276389bed176ddbb865b0de))
* headings ([1cd81b5](https://github.com/cds-snc/ai-answers/commit/1cd81b5fb8638e51f9257165df5663e66efaf8b0))
* id rendering for feedback radios ([7e3d698](https://github.com/cds-snc/ai-answers/commit/7e3d69843f11261c73a5822882318526a500201d))
* lang wrap off of div and into content ([c805054](https://github.com/cds-snc/ai-answers/commit/c80505460a0da00000cec29562cc29ad7d2932dd))
* match exec last 30 days to other panels ([59d8abf](https://github.com/cds-snc/ai-answers/commit/59d8abfc927422f6338f774563a8ce212c770fcd))
* match OL note decisions ([7b50f35](https://github.com/cds-snc/ai-answers/commit/7b50f35764a68013010e201fcbd77c529252d12d))
* pr review ([e460661](https://github.com/cds-snc/ai-answers/commit/e460661ff6df577d276d0822d5a771e9661b205f))
* prevent empty p tags ([630dd20](https://github.com/cds-snc/ai-answers/commit/630dd20e8258d27f421ea30d8a39991e85329b9d))
* radio group accessibility for public/expert feedback ([458cbda](https://github.com/cds-snc/ai-answers/commit/458cbda4ae5bd4ed62d0c483b2c8591ccdc5e1d8))
* radio group accessibility for public/expert feedback ([fec8201](https://github.com/cds-snc/ai-answers/commit/fec820188d8e749e9356eb5bd83e1207e8c659ec))
* referringURL to follow-up ([dd5c2cf](https://github.com/cds-snc/ai-answers/commit/dd5c2cf8abbfd955b211c6a7050c2e0bea76dfef))
* remove br ([6c20106](https://github.com/cds-snc/ai-answers/commit/6c20106ed4b825a9c49008e6b0394d615fd10a5c))
* remove dead css form-inline ([bc27c9c](https://github.com/cds-snc/ai-answers/commit/bc27c9c303d147c114c249bcfcf3cfad7e246c8c))
* remove nested &lt;main&gt; landmark on 16 pages ([bfe560b](https://github.com/cds-snc/ai-answers/commit/bfe560bea371bbd00418772a188f6bfb62b1fa1d))
* remove nested &lt;main&gt; landmark on 16 pages ([3b9db17](https://github.com/cds-snc/ai-answers/commit/3b9db17c6f5fab01039e46c2f7021080ad30dc96))
* remove stale comments ([98087a7](https://github.com/cds-snc/ai-answers/commit/98087a74d354b327329f8f3c1f686d52b3e05c27))
* scope answer lang tag to each section ([26fe6ad](https://github.com/cds-snc/ai-answers/commit/26fe6ad6d1c29ba2059ee02a4d3f8a029abb94b3))
* selected CEO for a CPP question ([9a4692f](https://github.com/cds-snc/ai-answers/commit/9a4692fdd6247744e34ef67084998f1a2545037d))
* selected CEO for a CPP question ([d0f5cf4](https://github.com/cds-snc/ai-answers/commit/d0f5cf4b1b58d58f6330c0ffadfc60378dcfa2a5))
* shared hook for numbering answers ([74ef4ce](https://github.com/cds-snc/ai-answers/commit/74ef4ce0aef90b218cf06163309cdb2d20a792ce))
* skip link button to link ([1068f63](https://github.com/cds-snc/ai-answers/commit/1068f632fbfd62d512745ef6ab48ae7d492c0535))
* skip link button to link ([2172317](https://github.com/cds-snc/ai-answers/commit/21723175349a7ca96695173b23f410120432f8c5))
* style adjustment ([f55ad3a](https://github.com/cds-snc/ai-answers/commit/f55ad3a7d56193e8ac0a50b764fd7ec82e880d17))
* try again ([85f4e55](https://github.com/cds-snc/ai-answers/commit/85f4e55fe4653806e80dc12c717d2b6571f77bb2))
* update note ([1b2c69a](https://github.com/cds-snc/ai-answers/commit/1b2c69a6a2d28f9a7be366be2c467c432f53ac57))
* use token ([307503b](https://github.com/cds-snc/ai-answers/commit/307503bd309abc06f6cdb273a43a9438a1dec5e9))

## [1.158.2](https://github.com/cds-snc/ai-answers/compare/v1.158.1...v1.158.2) (2026-06-30)


### Bug Fixes

* military transition from email ([c83d25e](https://github.com/cds-snc/ai-answers/commit/c83d25e8d0104aaa971e5d7ca3cca35a609cc0f0))
* more detail for retention ([70b269f](https://github.com/cds-snc/ai-answers/commit/70b269fade47a63d5ce012fcd607e0f97ae1e7c7))
* move the retention urls ([c140ded](https://github.com/cds-snc/ai-answers/commit/c140dede30b202040b1e1da6f2b87a6f1e830358))
* remove the danged regex ([dbf1408](https://github.com/cds-snc/ai-answers/commit/dbf14081ea043ba2d2492634533c9ad28c0c51a4))

## [1.158.1](https://github.com/cds-snc/ai-answers/compare/v1.158.0...v1.158.1) (2026-06-30)


### Bug Fixes

* button styling and focus fixes ([60471d9](https://github.com/cds-snc/ai-answers/commit/60471d992abace8d522a28694d1dae298cb95b09))

## [1.158.0](https://github.com/cds-snc/ai-answers/compare/v1.157.0...v1.158.0) (2026-06-30)


### Features

* add index status checking functionality to DataStoreService and update DatabasePage to use it ([818ee72](https://github.com/cds-snc/ai-answers/commit/818ee72a1df0b332b6d5a5c0faec9d840a363993))
* add index status checking functionality to DataStoreService and… ([cebfa07](https://github.com/cds-snc/ai-answers/commit/cebfa075ac517bac498baca62e01aaac060da929))
* enhance EvalDashboardPage with search feature and update aggregation logic for referredPublic chats ([de7ab01](https://github.com/cds-snc/ai-answers/commit/de7ab012671ab4520b08f4710d6429355ad34b35))


### Bug Fixes

* move eval dashboard search to top left ([8722866](https://github.com/cds-snc/ai-answers/commit/8722866a4abf4722139be91a5af76a431b8833fb))
* update EvalDashboardPage to disable search functionality for department and referring URL columns ([95fc2a0](https://github.com/cds-snc/ai-answers/commit/95fc2a097267f973ffd087fab8bb9cca91b70b19))
* update layout configuration for EvalDashboardPage to use feature objects ([629a396](https://github.com/cds-snc/ai-answers/commit/629a396bb66debd75e2210996106aade3a55acb8))

## [1.157.0](https://github.com/cds-snc/ai-answers/compare/v1.156.1...v1.157.0) (2026-06-30)


### Features

* enhance EvalDashboardPage with search feature and update aggreg… ([e917d09](https://github.com/cds-snc/ai-answers/commit/e917d09beaabc10fd473f67f55c6a474f78eabeb))
* enhance EvalDashboardPage with search feature and update aggregation logic for referredPublic chats ([de7ab01](https://github.com/cds-snc/ai-answers/commit/de7ab012671ab4520b08f4710d6429355ad34b35))


### Bug Fixes

* apply single-day range when clicking outside date picker ([a0c39c9](https://github.com/cds-snc/ai-answers/commit/a0c39c9e7d52e798320a5d054199aba67c4875c7))
* apply single-day range when clicking outside date picker after one date selected ([69ce594](https://github.com/cds-snc/ai-answers/commit/69ce59483c7b87e912ab46f7b18e481fcb28a456))
* move eval dashboard search to top left ([8722866](https://github.com/cds-snc/ai-answers/commit/8722866a4abf4722139be91a5af76a431b8833fb))
* update EvalDashboardPage to disable search functionality for department and referring URL columns ([95fc2a0](https://github.com/cds-snc/ai-answers/commit/95fc2a097267f973ffd087fab8bb9cca91b70b19))
* update guideline for shared semantics to centralize metric definitions ([ece07ba](https://github.com/cds-snc/ai-answers/commit/ece07ba877813e8b53850352236636e534500e84))
* update layout configuration for EvalDashboardPage to use feature objects ([629a396](https://github.com/cds-snc/ai-answers/commit/629a396bb66debd75e2210996106aade3a55acb8))
* update metrics to count harmful evaluations as answer errors ([24ac930](https://github.com/cds-snc/ai-answers/commit/24ac93034c1b93c37cd46536bd4fc01437b05162))
* update metrics to count harmful evaluations as answer errors ([3541023](https://github.com/cds-snc/ai-answers/commit/354102312be7501714b63a436afd43020d044531))

## [1.156.1](https://github.com/cds-snc/ai-answers/compare/v1.156.0...v1.156.1) (2026-06-29)


### Bug Fixes

* update chatId handling to generate current run chatId without ov… ([8cb5dea](https://github.com/cds-snc/ai-answers/commit/8cb5dea9afbbdd3f04b61033216f21faf797e061))
* update chatId handling to generate current run chatId without overwriting source chatId ([7ad49ce](https://github.com/cds-snc/ai-answers/commit/7ad49ce774c51673c86b764e4516941438d0513f))

## [1.156.0](https://github.com/cds-snc/ai-answers/compare/v1.155.0...v1.156.0) (2026-06-29)


### Features

* add support for chatId and referringUrl aliases in batch processing and dataset uploads ([2eb4a32](https://github.com/cds-snc/ai-answers/commit/2eb4a3269cae10daa4e235c4eee968832fbbf23a))
* fix date pills ([387a7f2](https://github.com/cds-snc/ai-answers/commit/387a7f254307f5a22875f51f3af9f89b62e7c54a))
* update file upload handling to support XLSX and CSV formats with improved parsing and validation ([174db30](https://github.com/cds-snc/ai-answers/commit/174db30093126bb88bc551dd6fe7ac6588effc83))


### Bug Fixes

* update French translations for connectivity and experimental analysis pages ([6bf4eb9](https://github.com/cds-snc/ai-answers/commit/6bf4eb9fa1880a9bbafc1db3f0b819f1132ad260))

## [1.155.0](https://github.com/cds-snc/ai-answers/compare/v1.154.0...v1.155.0) (2026-06-29)


### Features

* enhance experimental batch export with analyzer integration and dynamic header ordering ([ed0a9c4](https://github.com/cds-snc/ai-answers/commit/ed0a9c43575bbebc5dcb02b1459c6e1576b8a1c9))
* enhance experimental batch export with analyzer integration and… ([bd06957](https://github.com/cds-snc/ai-answers/commit/bd06957647f3390694d3db14d759f2846e9d2882))

## [1.154.0](https://github.com/cds-snc/ai-answers/compare/v1.153.0...v1.154.0) (2026-06-26)


### Features

* add APP_VERSION handling in workflows and server configuration ([a8b6558](https://github.com/cds-snc/ai-answers/commit/a8b6558ee22d016df466e3b5cfcfb2cdfed7f474))
* add APP_VERSION handling in workflows and server configuration ([45c3b0e](https://github.com/cds-snc/ai-answers/commit/45c3b0eb7741daab388803c95f94e885cec83928))
* add appVersion handling across chat and experimental batch APIs, including updates to models, services, and tests ([eeb7746](https://github.com/cds-snc/ai-answers/commit/eeb77463f11877c08547a78cd91f9d617c35bce2))
* add run label utility for consistent batch naming in UI components ([760a05c](https://github.com/cds-snc/ai-answers/commit/760a05cae211b7c980c2fb371a3bf5cf7864e9b0))
* enhance APP_VERSION retrieval logic in deployment workflow ([9f45027](https://github.com/cds-snc/ai-answers/commit/9f45027e3118da268e6c6026de6a6f9871d5c8d6))
* enhance experimental batch API with multi-turn chat support and app version tracking for auditing ([af24aa1](https://github.com/cds-snc/ai-answers/commit/af24aa1cda48d16ee766feb809d7b83d68f0dec7))
* enhance RefusalAnalyzer to detect short-query refusals and update description ([407b57d](https://github.com/cds-snc/ai-answers/commit/407b57df7fb1ff3db2410a712a12856e67c17aa7))
* implement NoOpAnalyzer and update related tests and configurations ([b362f67](https://github.com/cds-snc/ai-answers/commit/b362f676e95d5354b456754eab4572bd0c6038b2))
* implement SimilarAnswerAnalyzer and related tests for answer comparison and drift detection ([4751eed](https://github.com/cds-snc/ai-answers/commit/4751eedb10a88824dd437097864a65ce94e7ada9))
* referring url chat ([f2b7d31](https://github.com/cds-snc/ai-answers/commit/f2b7d31a18028977548f4e23720bff7665151078))
* refinements based on actual urls ([449c8c9](https://github.com/cds-snc/ai-answers/commit/449c8c962a7869ee92bf4335fa5ee6ddf16ee1d3))
* statcan label ([af7deec](https://github.com/cds-snc/ai-answers/commit/af7deecba0140ec219873b5441d8886fe85ce3e7))
* update package dependencies and add unit tests for Experimental… ([acb4dee](https://github.com/cds-snc/ai-answers/commit/acb4deed8114e04e288e4a20b0c30db38d44914b))


### Bug Fixes

* address zero search results issue ([af8179d](https://github.com/cds-snc/ai-answers/commit/af8179d425c5ca4adf3dbddc35b43b3cc3d3b21c))
* revise new line to codes not just question numbers ([67c2e47](https://github.com/cds-snc/ai-answers/commit/67c2e47a289629509a13f90958a6d8b980490863))
* tell it to ignore question numbers ([eb0510b](https://github.com/cds-snc/ai-answers/commit/eb0510b2f6a02899b962fe42cb7553a2a2aa711a))

## [1.153.0](https://github.com/cds-snc/ai-answers/compare/v1.152.0...v1.153.0) (2026-06-26)


### Features

* enhance SystemHealthMonitor with detailed logging and failure w… ([b4190af](https://github.com/cds-snc/ai-answers/commit/b4190aff18921ea8ba349b1bb25fb1469688167b))
* enhance SystemHealthMonitor with detailed logging and failure window management ([454b8d6](https://github.com/cds-snc/ai-answers/commit/454b8d61f34c7c7a81c68dc2d4cbdc3e3870dd4d))
* pin Node.js version to 24.18.0 in Dockerfiles and package-lock.… ([7657c40](https://github.com/cds-snc/ai-answers/commit/7657c402ec44408e3c9daeabfd79460776d59d38))
* pin Node.js version to 24.18.0 in Dockerfiles and package-lock.json ([f1277ce](https://github.com/cds-snc/ai-answers/commit/f1277ce993d1b0d06faedeb7fa87f27ccc3cbf9f))
* update package dependencies and add unit tests for ExperimentalDatasetsPage ([3a5d9a1](https://github.com/cds-snc/ai-answers/commit/3a5d9a1f01052c7afd4cf51bbc998fbb27e758db))


### Miscellaneous Chores

* pin node to 24.18.0 ([5d4f661](https://github.com/cds-snc/ai-answers/commit/5d4f66160a96be3595f850df1f13e03619f4b62e))

## [1.152.0](https://github.com/cds-snc/ai-answers/compare/v1.151.1...v1.152.0) (2026-06-25)


### Features

* add auto-disable on error setting and error template ID to system health configuration ([da39c14](https://github.com/cds-snc/ai-answers/commit/da39c14aae21f4df7022d93f9dce3eb0df9ab2cd))
* add detailed comments to SystemHealthMonitor for clarity on health strategy ([b688a4f](https://github.com/cds-snc/ai-answers/commit/b688a4f1c17a439e31267bc60d560c05521e654a))
* add fast interval setting to system health configuration and up… ([9bd9254](https://github.com/cds-snc/ai-answers/commit/9bd9254d33e4bb65b22fd372182f7ef7c216a43c))
* add fast interval setting to system health configuration and update related components ([d9e3a9c](https://github.com/cds-snc/ai-answers/commit/d9e3a9cc5e13b9cde100192297ab12a1b8011179))
* add health monitoring settings to SettingsPage and implement Sy… ([d5b2fd5](https://github.com/cds-snc/ai-answers/commit/d5b2fd5d173aaa24c36464a1f041e62c0a44c287))
* add logging of dependency check state in development environment ([5e1b64e](https://github.com/cds-snc/ai-answers/commit/5e1b64e19e5368bf2576e2127feed1eb633d5c56))
* adjust for canada.ca domain ([b188917](https://github.com/cds-snc/ai-answers/commit/b188917d084f6b65fc32d0b12e7ab842b88d30bf))
* canada dot ca for sr consistency ([6cb1382](https://github.com/cds-snc/ai-answers/commit/6cb13824f6f99024522e92850c80030cea41da82))
* cleanup note ([0ecabdc](https://github.com/cds-snc/ai-answers/commit/0ecabdc527b208d7300a7aa0fd637bf215769f8d))
* note ([ca90080](https://github.com/cds-snc/ai-answers/commit/ca900809822bfe3e922e0de06db86d058e4a2b88))
* note, clean up ([61ee4d4](https://github.com/cds-snc/ai-answers/commit/61ee4d401c98abcbcd66eb95e68e4feab03db861))
* refinement ([8030def](https://github.com/cds-snc/ai-answers/commit/8030def3209c25a166e9aea1b118f3da97a6833a))
* rmv note, fixed ([51dfe1d](https://github.com/cds-snc/ai-answers/commit/51dfe1d5ccf53c881570bab45f420b44ddb26929))
* update SystemHealthMonitor to disable clearFailures logic and adjust test case for fast interval behavior ([1f27dcd](https://github.com/cds-snc/ai-answers/commit/1f27dcda5749ccf45a6f6031c4c7bc46dee777f1))

## [1.151.1](https://github.com/cds-snc/ai-answers/compare/v1.151.0...v1.151.1) (2026-06-24)


### Bug Fixes

* add retry for search to prevent premature close ([2cb576d](https://github.com/cds-snc/ai-answers/commit/2cb576d52174a1eaa1c1c0fa884f9691512a9492))
* add retry for search to prevent premature close ([978a468](https://github.com/cds-snc/ai-answers/commit/978a46840875f82036c81b50b450f40bb765c066))

## [1.151.0](https://github.com/cds-snc/ai-answers/compare/v1.150.0...v1.151.0) (2026-06-24)


### Features

* add refer urls for partners ([7a87dca](https://github.com/cds-snc/ai-answers/commit/7a87dca56d3eb2f5c1c38600e77a1b9093af07ba))
* citation table ([000a1db](https://github.com/cds-snc/ai-answers/commit/000a1db74557b0e693fa15e28e3b56c949b7fc48))


### Bug Fixes

* add loading state for partner dash ([c3c7b70](https://github.com/cds-snc/ai-answers/commit/c3c7b70ec130e47c651e19ab9f70128099728e93))
* add today back into filter panel ([61ebe6d](https://github.com/cds-snc/ai-answers/commit/61ebe6d60cdfc140333b8d09ca700afa5ab66160))
* change All data label to "Last 12 months" ([09f5605](https://github.com/cds-snc/ai-answers/commit/09f5605dbe3f31bb5ee2f10a033e8d645c58182b))
* design tweaks ([f567687](https://github.com/cds-snc/ai-answers/commit/f567687ba61335c2f03db4129785500e9fa892a8))

## [1.150.0](https://github.com/cds-snc/ai-answers/compare/v1.149.0...v1.150.0) (2026-06-23)


### Features

* add design instructions, css cleanup instructions ([620d968](https://github.com/cds-snc/ai-answers/commit/620d9683745aaf7423bf5224c2989ca91ca4b50c))
* add design instructions, css cleanup instructions ([240b555](https://github.com/cds-snc/ai-answers/commit/240b5555680b8ef44cc4cbd9949cbd824201f5c2))
* adjustments for clarity ([4aff28d](https://github.com/cds-snc/ai-answers/commit/4aff28dc239295f3edee5cb3f4afa1765ae7d157))


### Bug Fixes

* add line numbers ([2f14caa](https://github.com/cds-snc/ai-answers/commit/2f14caa58b949b48e9d6504ae06bcedfbf8a2161))
* add new ERI pages ([a32082a](https://github.com/cds-snc/ai-answers/commit/a32082a7b908ae226a3044f3d488f8c6943945e3))
* delete blocking testset ([a0b9687](https://github.com/cds-snc/ai-answers/commit/a0b96877addf3e445a9cf3a5a726b0dbb54cea6c))
* renumber the files first ([24a4781](https://github.com/cds-snc/ai-answers/commit/24a4781bf786abfb76884d37451300f2653c200c))

## [1.149.0](https://github.com/cds-snc/ai-answers/compare/v1.148.0...v1.149.0) (2026-06-22)


### Features

* enable response streaming for Lambda Web Adapter ([798ef7d](https://github.com/cds-snc/ai-answers/commit/798ef7d91444e69eb9668d5d17456c8ce2297054))
* enable response streaming for Lambda Web Adapter ([5ba7e3e](https://github.com/cds-snc/ai-answers/commit/5ba7e3e8e78ded079183c33183281bb5a359d991))
* note about data and load ([0b725ba](https://github.com/cds-snc/ai-answers/commit/0b725baa2c18995510fbececf26113247f774b57))


### Bug Fixes

* add layout configuration for paging info in eval and auto eval dashboards ([4951c41](https://github.com/cds-snc/ai-answers/commit/4951c41f9b4a41e8430df21b00fc361c85cfe262))
* add page number display to eval and auto eval dashboards ([3782e59](https://github.com/cds-snc/ai-answers/commit/3782e593f3801c316ccc2fa753a4d02c6c0aa60c))
* replace double aggregation with $setWindowFields in eval dashboard ([7cb79e1](https://github.com/cds-snc/ai-answers/commit/7cb79e18928c877d0e3512a8748dbc6f13c0c9ed))
* update eval and auto eval dashboards to improve table reload and pagination features ([892c8d8](https://github.com/cds-snc/ai-answers/commit/892c8d86893756bd655c37c6fb259b82b68d9e71))
* update eval dashboard tests to use container and within for heading checks ([c416eed](https://github.com/cds-snc/ai-answers/commit/c416eedb24043caae02cb20cc646503a675a7ffa))
* update eval dashboard to remove double aggregation and adjust response structure ([e2dbcf3](https://github.com/cds-snc/ai-answers/commit/e2dbcf3d85704dd41cefa9c396c49e120633a8f8))

## [1.148.0](https://github.com/cds-snc/ai-answers/compare/v1.147.0...v1.148.0) (2026-06-19)


### Features

* add expert feedback document validation and enhance error handling for metadata lookup ([d2b1397](https://github.com/cds-snc/ai-answers/commit/d2b1397a38d0e66bd8b0360c836a904bbccf690a))
* add guideline for fail-fast contracts to improve input handling ([8826737](https://github.com/cds-snc/ai-answers/commit/8826737486492a6c39bf1afa60b46e890e59db63))
* add summary for metadata batch results in English and French locales ([1617c85](https://github.com/cds-snc/ai-answers/commit/1617c85481940f66e8f72c608d24ed30e640cd39))
* enhance embedding regeneration and metadata processing with cumulative progress tracking ([6b63f3a](https://github.com/cds-snc/ai-answers/commit/6b63f3a698b95fb47f3c91808fd6e178242b8a47))
* enhance EmbeddingMetadataService with dynamic update filter and updateScope parameter ([1fd1b36](https://github.com/cds-snc/ai-answers/commit/1fd1b36d144bf31dcdf0fa9b27e68f92844f70ff))
* enhance metadata backfill process with phase handling and localization support ([be05c32](https://github.com/cds-snc/ai-answers/commit/be05c32a0349327804bb714d10f8e2e66486806e))
* Generic QA Workflow optimizations ([5912d7e](https://github.com/cds-snc/ai-answers/commit/5912d7eb1984c2e6fe9a86b66366dd7a5ae13266))
* implement embedding metadata lookup functionality with localization support ([aa2b248](https://github.com/cds-snc/ai-answers/commit/aa2b2480c5e128d22eb7f80b6017ead7bbd29652))
* update recencyDays parameter to 365 for similarQuestions node ([97dc820](https://github.com/cds-snc/ai-answers/commit/97dc8204dc573a4fcd6187f4275a694a2544b29c))


### Bug Fixes

* avoid biological ([6d2793d](https://github.com/cds-snc/ai-answers/commit/6d2793d0906ae87cd509d799f9462e82fdae8162))
* CEO scenario ([d4568d5](https://github.com/cds-snc/ai-answers/commit/d4568d56887c8fb97ec28b3b00ec58876e185fa1))
* reinforce AI Answers is CEO-BEC dept scenario ([6349ce4](https://github.com/cds-snc/ai-answers/commit/6349ce4e51cc9aab5d208b8a32f9f25643131a56))
* simplify about pages ([3735927](https://github.com/cds-snc/ai-answers/commit/373592784b67529c046a4e090b277acb654516c7))
* typo and clarify ([9cee7c3](https://github.com/cds-snc/ai-answers/commit/9cee7c3017af012e1a240f95db1a56b11f206806))
* update ISC scenario re eligibility ([681888c](https://github.com/cds-snc/ai-answers/commit/681888ccab6da6f83769f684e54c568e2e3e046c))

## [1.147.0](https://github.com/cds-snc/ai-answers/compare/v1.146.1...v1.147.0) (2026-06-18)


### Features

* exec dashboard reorder ([89e6b0c](https://github.com/cds-snc/ai-answers/commit/89e6b0ccf0e33f3605e17cd79f18188ba09ce02b))
* exec dashboard reorder ([f36926b](https://github.com/cds-snc/ai-answers/commit/f36926b75ed0dc6e3b1838e138f9341e54e04fe5))
* pr cleanup ([6ccff8d](https://github.com/cds-snc/ai-answers/commit/6ccff8d9619a39596733bbfe9c3be7607e2e6ed5))
* pr review fix cont. ([2fd7796](https://github.com/cds-snc/ai-answers/commit/2fd7796ce3eb39856eeb689a0a1ce3fcfcadf26a))
* pr review fixes ([ad54bdc](https://github.com/cds-snc/ai-answers/commit/ad54bdcda90f0fec53345b8458fd32f2bb86fe7e))


### Bug Fixes

* code review and change exec to only use PUBLIC not ADMIN ([a0f1c30](https://github.com/cds-snc/ai-answers/commit/a0f1c30f33cff9e23321b9db3ee5bbf56aec33dc))
* filter match start date of data ([27d185f](https://github.com/cds-snc/ai-answers/commit/27d185fdc6fb2da6ecb8b6886c56964b260d70b5))
* label ([b40cfcb](https://github.com/cds-snc/ai-answers/commit/b40cfcb8e5cde83ee28b19893a2fb390f9d29e0d))
* redundancy from pr review ([68c1ed7](https://github.com/cds-snc/ai-answers/commit/68c1ed7766aa4c2b0689e6e10874585c5f0ec968))
* referringUrl rules for Public-referring ([75f4def](https://github.com/cds-snc/ai-answers/commit/75f4def5a6f9c42937a0aef8d9b788fa31cf8682))
* tooltips show count not duplicate percentage ([7ec58e7](https://github.com/cds-snc/ai-answers/commit/7ec58e79511c531955189100aed5e81a3456de3f))
* update note ([2e9e2cc](https://github.com/cds-snc/ai-answers/commit/2e9e2ccf68126c6f293925f9bbcd7b7ff4655913))
* use start date in heading ([ce92ff0](https://github.com/cds-snc/ai-answers/commit/ce92ff062d1ccbb8c85b5c7468952fca6b301af6))

## [1.146.1](https://github.com/cds-snc/ai-answers/compare/v1.146.0...v1.146.1) (2026-06-17)


### Bug Fixes

* expert evaluation and partner count, calendar apply bttn ([c8f9a23](https://github.com/cds-snc/ai-answers/commit/c8f9a2356fd178c444578d10d78e61bcdf69f15c))

## [1.146.0](https://github.com/cds-snc/ai-answers/compare/v1.145.0...v1.146.0) (2026-06-17)


### Features

* add single probe descriptions and additional probe options for DocumentDB 8 capability tests ([7367990](https://github.com/cds-snc/ai-answers/commit/7367990eef9d47077ffdd89654231b79cfff27e2))
* implement capability probe response builder and benchmark execution for DocumentDB 8 ([92d3d0d](https://github.com/cds-snc/ai-answers/commit/92d3d0d2b57f408d5fbaa2308c33516e2bcab040))


### Bug Fixes

* improve probe validation in capability probe result builder ([588fdd7](https://github.com/cds-snc/ai-answers/commit/588fdd79d70c8c101ab42f45bf1334a5f6080b57))

## [1.145.0](https://github.com/cds-snc/ai-answers/compare/v1.144.0...v1.145.0) (2026-06-17)


### Features

* enhance capability probe with production-specific configuration… ([f39a2d3](https://github.com/cds-snc/ai-answers/commit/f39a2d3dd9cc7907f6753e5316e800ee3196dfc1))
* enhance capability probe with production-specific configurations and improved error handling ([c2dcd30](https://github.com/cds-snc/ai-answers/commit/c2dcd3053b99093915d45bb38227125fe9157649))

## [1.144.0](https://github.com/cds-snc/ai-answers/compare/v1.143.0...v1.144.0) (2026-06-17)


### Features

* add ANN post-filter recommendation to English and French locales ([39eae61](https://github.com/cds-snc/ai-answers/commit/39eae61a94449ad0f887baffc2db2e0c656c97a1))
* add DocumentDB 8 vector search capability test and related UI components ([62581eb](https://github.com/cds-snc/ai-answers/commit/62581eb14bbb90d3ec6ae147f4b4189cda7daf44))
* add tests for DocumentDB 8 vector search capabilities ([978a7ea](https://github.com/cds-snc/ai-answers/commit/978a7ea13974048dc7701938b500a79588ecb548))
* remove docdb5 ([06d2ac6](https://github.com/cds-snc/ai-answers/commit/06d2ac689f60c3e43a0163ed9a44b7411bc14a35))
* remove docdb5 ([8917433](https://github.com/cds-snc/ai-answers/commit/8917433d29a13bdd14d579b1ab8276fdf6b7a097))
* remove references to DocumentDB 8 and related parameters ([58f7d2f](https://github.com/cds-snc/ai-answers/commit/58f7d2f2cf8937f0973c63353d560afcbccbdc9c))
* update DocumentDB instance references to remove version-specific identifiers ([6948610](https://github.com/cds-snc/ai-answers/commit/694861026ec6c89dd0082185ecb16ee76fcc9a5d))
* update DocumentDB references to remove version-specific identifiers ([d8229e1](https://github.com/cds-snc/ai-answers/commit/d8229e16ad8851523ca30e2d06a2929bcc86d998))


### Bug Fixes

* remove DOCDB_5_URI and DOCDB_8_URI from Lambda deploy script ([aaef73e](https://github.com/cds-snc/ai-answers/commit/aaef73e10677e0131760f9f19dc1a31835b9f394))


### Miscellaneous Chores

* remove DocumentDB 5 support and related code ([9484834](https://github.com/cds-snc/ai-answers/commit/94848346c9cd4a8e4382dd25c7c9e878a98506b8))

## [1.143.0](https://github.com/cds-snc/ai-answers/compare/v1.142.0...v1.143.0) (2026-06-16)


### Features

* add indigenous language toggle ([1eaacf6](https://github.com/cds-snc/ai-answers/commit/1eaacf6ae81a8ed77acaeb451518522c22674d9d))
* add OL policy stuff ([bd745a8](https://github.com/cds-snc/ai-answers/commit/bd745a82e9a755f506ab30fc525b925b231ce65f))
* add switch in settings for language on off ([1ed911d](https://github.com/cds-snc/ai-answers/commit/1ed911d38037f1e2adf4e0e1286db7389b692792))


### Bug Fixes

* add actual guardrail to block indigenous languages ([22bd038](https://github.com/cds-snc/ai-answers/commit/22bd03825c4d31d5135b4277edaeefeb6d650f5d))
* add exception to translation to explain to ask in same language ([1fa67c2](https://github.com/cds-snc/ai-answers/commit/1fa67c2f4d1ca3fa934c4e610cbe8fb2a29c5199))
* change to on off instead of yes no for blocking setting ([d0d7a86](https://github.com/cds-snc/ai-answers/commit/d0d7a86a4d81b6fbdc9776ec4662a3ce97f0397a))
* change user message to cover blocked languages ([99caa55](https://github.com/cds-snc/ai-answers/commit/99caa55b01648b252d9b0de643468086fd6c1685))
* deterministic check to solve question instructions ([4e2467f](https://github.com/cds-snc/ai-answers/commit/4e2467f5d00e4baadfd6383032ae66e20904e782))
* make chats open in new tab ([9dba730](https://github.com/cds-snc/ai-answers/commit/9dba730352aeb9f9593aade4a318a3a53d763c98))
* try again ([465035d](https://github.com/cds-snc/ai-answers/commit/465035d0ad294c449edfdaaef24580de64e46202))

## [1.142.0](https://github.com/cds-snc/ai-answers/compare/v1.141.0...v1.142.0) (2026-06-11)


### Features

* implement settings cache refresh functionality and update Docum… ([364f6cf](https://github.com/cds-snc/ai-answers/commit/364f6cfc6f0611172c9b6137a694deb7f3a1bf2e))
* implement settings cache refresh functionality and update DocumentDB version handling ([e432943](https://github.com/cds-snc/ai-answers/commit/e4329430488a621c8f9cc070470e100a5a47d663))

## [1.141.0](https://github.com/cds-snc/ai-answers/compare/v1.140.0...v1.141.0) (2026-06-11)


### Features

* add language normalization for reset link and implement tests f… ([5f0b28d](https://github.com/cds-snc/ai-answers/commit/5f0b28d10fd71036573ca03215e077bb56a6b6ab))
* add language normalization for reset link and implement tests for sendResetHandler ([53013fc](https://github.com/cds-snc/ai-answers/commit/53013fc5086da97762518815d4ecafe1a4f0f34c))
* update reset link handling to support multiple languages and improve security ([e738d8d](https://github.com/cds-snc/ai-answers/commit/e738d8de767d7b474678af94adb51689a0228887))

## [1.140.0](https://github.com/cds-snc/ai-answers/compare/v1.139.0...v1.140.0) (2026-06-10)


### Features

* cleanup ([50a91dc](https://github.com/cds-snc/ai-answers/commit/50a91dc4d08d3611955013300bf1f466d20b4bcd))
* dashboard refinements ([a1052a2](https://github.com/cds-snc/ai-answers/commit/a1052a2abea8de50deec71af50c0d51596d801dd))
* fiddling with layout ([2de295e](https://github.com/cds-snc/ai-answers/commit/2de295ed03bdd3121d7b3731923a473b0d372afe))
* refine look and feel ([54120ad](https://github.com/cds-snc/ai-answers/commit/54120adb2377395740648c1ce9db1a620ce1fa17))
* styling, function with text / height ([0dcc681](https://github.com/cds-snc/ai-answers/commit/0dcc681e2555198c894db5a286e9a60bbf9fc0d5))
* tweaking spacing ([e3b42f3](https://github.com/cds-snc/ai-answers/commit/e3b42f3c2b369b2799b7219cc50d5c06dab60eb4))


### Bug Fixes

* revise prompt ([6328f6a](https://github.com/cds-snc/ai-answers/commit/6328f6a2132d3933b9bf02258f22abe7deb6cf56))

## [1.139.0](https://github.com/cds-snc/ai-answers/compare/v1.138.0...v1.139.0) (2026-06-10)


### Features

* add limit to batch runs ([bc0003d](https://github.com/cds-snc/ai-answers/commit/bc0003d6709129bcbdddc170d84d8a2044488feb))

## [1.138.0](https://github.com/cds-snc/ai-answers/compare/v1.137.0...v1.138.0) (2026-06-10)


### Features

* auto-close on results panels ([8fa9d00](https://github.com/cds-snc/ai-answers/commit/8fa9d000212f2272205f2cb1ab39da0e616f7981))
* blocked query counter backend and front end ([a907193](https://github.com/cds-snc/ai-answers/commit/a9071931979d5c047e42129d3b7be166b0373e9a))
* fix as global rule ([af2e44f](https://github.com/cds-snc/ai-answers/commit/af2e44fd713746aa67802b38ea1c7d14a35fe758))
* fix icon ([0d389b2](https://github.com/cds-snc/ai-answers/commit/0d389b2df5c2339489d5df3d3cca8ae6f3d3630e))
* fix in global - for about page ([0dcb1ca](https://github.com/cds-snc/ai-answers/commit/0dcb1ca0cb83dfa9ba91bfa782ba869cb5819663))
* state change for auto close ([1f26096](https://github.com/cds-snc/ai-answers/commit/1f2609678c6505b6f872cf652bc9b48e76c6629b))


### Bug Fixes

* add script kiddie words to regex blocking ([a5f96a4](https://github.com/cds-snc/ai-answers/commit/a5f96a4057cb503e11cb395c779e8ca147da8118))
* caret placement ([b1ed62e](https://github.com/cds-snc/ai-answers/commit/b1ed62e3f897a124ab2bf3f4fd3b0bf28b2d1a90))

## [1.137.0](https://github.com/cds-snc/ai-answers/compare/v1.136.0...v1.137.0) (2026-06-09)


### Features

* enhance API route handling and add lightweight 404 responses ([742e70a](https://github.com/cds-snc/ai-answers/commit/742e70a8e03c2dc0c84f7d7118116f6d4de2115e))
* enhance API route handling and add lightweight 404 responses ([84ff2ba](https://github.com/cds-snc/ai-answers/commit/84ff2ba960fa79ae405cceb1d03c27559b30e6a1))
* fix nbsp ([d48ac35](https://github.com/cds-snc/ai-answers/commit/d48ac35ad5913f3e173d545b015ca47d14bb68a3))
* fix saving ([e4c6f91](https://github.com/cds-snc/ai-answers/commit/e4c6f912ff4edbda4e32e5026f2b9733bd439d82))
* refine CSS rules ([aa82e67](https://github.com/cds-snc/ai-answers/commit/aa82e674ba06d1a2d2c14f2f8c23ec721b9584ba))
* refine functions ([747729d](https://github.com/cds-snc/ai-answers/commit/747729d63fabfe45ef44d084bf684d1cac0dc4f5))
* show password support all browsers ([3309076](https://github.com/cds-snc/ai-answers/commit/3309076d78def2d1f61a05c334bcbe3820580ce0))


### Bug Fixes

* update noticeRole prop in OutageComponent and HomePage ([9e12784](https://github.com/cds-snc/ai-answers/commit/9e127844fbf65b07ec2dc0fabfda53619d97db0a))
* update noticeRole prop in OutageComponent and HomePage ([cdb2195](https://github.com/cds-snc/ai-answers/commit/cdb21952ff57d14a47fb88022592a69c58c54aa1))

## [1.136.0](https://github.com/cds-snc/ai-answers/compare/v1.135.0...v1.136.0) (2026-06-08)


### Features

* fix cont. ([37222fb](https://github.com/cds-snc/ai-answers/commit/37222fb18622c963c1c678c03b057684885f1062))
* fix error message appearance ([c298839](https://github.com/cds-snc/ai-answers/commit/c2988399c7ed974ad4fcac0e85e30f295b083ec7))
* move filter under heading ([c1a6f08](https://github.com/cds-snc/ai-answers/commit/c1a6f08e22e792319492816a1499b8b90a2af20a))
* refinements ([237f6f0](https://github.com/cds-snc/ai-answers/commit/237f6f0a7ca51cf831251e7de2dd8caa8f828516))
* remove dead key ([a900d08](https://github.com/cds-snc/ai-answers/commit/a900d08d1737ce5b0a6601072baec67e4fb3b33d))
* spacing ([e05e9a1](https://github.com/cds-snc/ai-answers/commit/e05e9a14ffa1046e1a42386f98c876de9c57ca19))
* style fixes, text fixes ([c784622](https://github.com/cds-snc/ai-answers/commit/c784622fae5c25d78832031ed402a13ee2423f3d))
* styling, structuring html ([23f5e68](https://github.com/cds-snc/ai-answers/commit/23f5e68db81a8d4a6b0d965b8a81a4084c73c841))
* styling, structuring html ([5b10f2f](https://github.com/cds-snc/ai-answers/commit/5b10f2f8fe72d2eccdcbcc64761c9868736dc91b))
* update ([23a7f3c](https://github.com/cds-snc/ai-answers/commit/23a7f3cd351e2307ea8f4f25d7d5966cd70ed9ba))

## [1.135.0](https://github.com/cds-snc/ai-answers/compare/v1.134.0...v1.135.0) (2026-06-05)


### Features

* wire in tech metrics - were stubs ([b152656](https://github.com/cds-snc/ai-answers/commit/b15265609845124a916e71e74df38dbb0ecf3a56))


### Bug Fixes

* add tech metrics to partner dashboard too ([f8f2701](https://github.com/cds-snc/ai-answers/commit/f8f270194595d9486ede9e4cb31a7a50ce219364))
* labels for feedback chart ([f84c969](https://github.com/cds-snc/ai-answers/commit/f84c9699b18347ae5a35061f32fe9712988cea38))
* last 30 days dates to match in different panels ([da483f4](https://github.com/cds-snc/ai-answers/commit/da483f441ece32556a54902719fc9b514ba232c0))
* more moving ([77d450c](https://github.com/cds-snc/ai-answers/commit/77d450ca9ffe784f2c8681117b9ca15fbdb779c7))
* move stuff around ([4d15200](https://github.com/cds-snc/ai-answers/commit/4d152003146e6b671463c214054b11eac2ad76a8))

## [1.134.0](https://github.com/cds-snc/ai-answers/compare/v1.133.0...v1.134.0) (2026-06-05)


### Features

* exec dashboard ([2a607db](https://github.com/cds-snc/ai-answers/commit/2a607dba7cffdb55b95bf01c74961027dd934b47))


### Bug Fixes

* add new operations panel but it's broken ([240c1a4](https://github.com/cds-snc/ai-answers/commit/240c1a4d762ba398ef2590dcbe040f28e252d913))
* margins and code review ([421587f](https://github.com/cds-snc/ai-answers/commit/421587feda86eac83def52c4a2a8b0ed175af8ff))
* margins were too wide ([83e4329](https://github.com/cds-snc/ai-answers/commit/83e43297eadfe286ec1eb3c0b1b1cacf02cb332c))
* move stuff label stuff ([c9bfecd](https://github.com/cds-snc/ai-answers/commit/c9bfecdba2713e507dc5564156af430f389d9da0))

## [1.133.0](https://github.com/cds-snc/ai-answers/compare/v1.132.0...v1.133.0) (2026-06-04)


### Features

* enable DocumentDB 8 in production configuration ([a65b677](https://github.com/cds-snc/ai-answers/commit/a65b6775c6ad97bc332aff8c340c51dbd41e8390))
* enable DocumentDB 8 in production configuration ([f670fe7](https://github.com/cds-snc/ai-answers/commit/f670fe7b052fc75cdc4d0d1557a92a6531f94b20))


### Miscellaneous Chores

* **deps:** bump react-router and react-router-dom ([e571d07](https://github.com/cds-snc/ai-answers/commit/e571d073c2007ac2228a635139e0e946ba5fd7da))
* **deps:** bump react-router and react-router-dom ([cd028ba](https://github.com/cds-snc/ai-answers/commit/cd028baefb4323544d72a2dc6b26d96db35b8f84))

## [1.132.0](https://github.com/cds-snc/ai-answers/compare/v1.131.1...v1.132.0) (2026-06-03)


### Features

* add expert evaluation chat export functionality and update locales ([6619226](https://github.com/cds-snc/ai-answers/commit/6619226ca74f9b1842dbaf5764be240a7b061b6b))
* add logging for database connection details in dbConnect function ([e5d642c](https://github.com/cds-snc/ai-answers/commit/e5d642c7afe2b1182dc30ef704ce32a4840abad0))
* add support for DocumentDB 8 configuration in terragrunt ([e76be91](https://github.com/cds-snc/ai-answers/commit/e76be9181a151c61c8c5418df4098e393b95f644))
* add toggle to ensure prod does not get deploy for docdb8 until tested. ([c90b72f](https://github.com/cds-snc/ai-answers/commit/c90b72f7b832199f5d67efd26737e068228067af))
* refactor countInteractionMissingChildren to use dynamic lookup conditions for missing children ([8d0d7ba](https://github.com/cds-snc/ai-answers/commit/8d0d7ba61998062dd42ac3ed998459592df3a60e))
* simplify DocumentDB 8 resource configurations by removing count conditions ([9ca73d8](https://github.com/cds-snc/ai-answers/commit/9ca73d8c3e28b23401afe36f45e0d9363b7a16fe))


### Miscellaneous Chores

* **deps:** bump vitest from 3.2.4 to 4.1.0 ([bba946f](https://github.com/cds-snc/ai-answers/commit/bba946ffa23b502fd90442f293216716879f8387))

## [1.131.1](https://github.com/cds-snc/ai-answers/compare/v1.131.0...v1.131.1) (2026-06-02)


### Bug Fixes

* add recency to expert eval use ([994d443](https://github.com/cds-snc/ai-answers/commit/994d4432844506f2a63a95641f3de2c829667293))
* apply threshold ([bb4e258](https://github.com/cds-snc/ai-answers/commit/bb4e2582570cc03793a5e87054421496f585cf67))


### Miscellaneous Chores

* remove peer flag from several dependencies and add @emnapi/core and @emnapi/runtime ([e9e5726](https://github.com/cds-snc/ai-answers/commit/e9e57260802072d1b9d5231b13d03b18653da313))

## [1.131.0](https://github.com/cds-snc/ai-answers/compare/v1.130.0...v1.131.0) (2026-05-28)


### Features

* add AAFC as partner ([497d5ca](https://github.com/cds-snc/ai-answers/commit/497d5ca05f86960c8d08313f5deb2f910f627737))
* add AAFC as partner - tested ([1fce636](https://github.com/cds-snc/ai-answers/commit/1fce636ec644d93a74f8a2791eb7628d19340ea8))
* combine decimals in file ([461cf51](https://github.com/cds-snc/ai-answers/commit/461cf51861c3d50714a6afe08993e8374c08f754))
* fix table sorting ([2954f49](https://github.com/cds-snc/ai-answers/commit/2954f49fe9cf4de2c3aa6133fb1f63a808e31b11))
* number format refinement ([b147ff5](https://github.com/cds-snc/ai-answers/commit/b147ff5d209daae463f1c90828e41141cea1b3ed))


### Bug Fixes

* add ebola url to temporary measures ([93c3e97](https://github.com/cds-snc/ai-answers/commit/93c3e97469ff80cef6aaee7d5f97c8769e002336))
* add ebola url to temporary measures ([b692a70](https://github.com/cds-snc/ai-answers/commit/b692a702518497147ee473dc8e13b6307d7c1b9b))
* clear text input on search ([aaaeef2](https://github.com/cds-snc/ai-answers/commit/aaaeef26203cdd5a7d0d194ee603a47c9830247a))
* clear text input on search ([9560309](https://github.com/cds-snc/ai-answers/commit/956030940373da6b869430e41d92e007e7a1afce))
* french number formatting ([14c5a9c](https://github.com/cds-snc/ai-answers/commit/14c5a9cde711f4dc12d43429c84b2843938f9d06))
* french number formatting ([1a9bf58](https://github.com/cds-snc/ai-answers/commit/1a9bf58624c5b5ed83db6dcda8cd25a2a94d0fe0))
* french number formatting ([c3317c3](https://github.com/cds-snc/ai-answers/commit/c3317c3d83c602f4c42e1fe3a70ed2f9b334c9fd))
* handle percentage ([f2b4d47](https://github.com/cds-snc/ai-answers/commit/f2b4d47f3993d1443d0ada0fc8ae0a33f068236a))
* update agents for number formatting ([bdd92ac](https://github.com/cds-snc/ai-answers/commit/bdd92acad7f1743b24b6213397f5f58b807c5e09))


### Miscellaneous Chores

* **deps-dev:** bump vite from 5.4.21 to 8.0.14 ([586bb10](https://github.com/cds-snc/ai-answers/commit/586bb104f49a490c5aa71e4eb03bd27a919b1ba8))
* **deps-dev:** bump vite from 5.4.21 to 8.0.14 ([620ead3](https://github.com/cds-snc/ai-answers/commit/620ead39c01379d823ba236c94874a6de334f2cb))
* **deps:** bump postcss from 8.5.6 to 8.5.15 ([c66a43c](https://github.com/cds-snc/ai-answers/commit/c66a43c2d34a139cf0709b330115ebf2533775b4))
* **deps:** bump postcss from 8.5.6 to 8.5.15 ([278d2bc](https://github.com/cds-snc/ai-answers/commit/278d2bc2812b69631eda74e37c4eddacd9656977))
* **deps:** bump tmp from 0.2.5 to 0.2.7 ([cb46503](https://github.com/cds-snc/ai-answers/commit/cb465037a3be74c90377a497f7302b885842a7c3))
* format dependencies section in package.json ([865a99c](https://github.com/cds-snc/ai-answers/commit/865a99c2f0e4e6b553505801e80f3ea4d75f6ab8))
* remove peer flag from several dependencies and add @emnapi/core and @emnapi/runtime ([4df747e](https://github.com/cds-snc/ai-answers/commit/4df747ead70db4e4468f55729418df7fe1312d13))
* update @vitejs/plugin-react to v5.0.0 and add esbuild as a dependency ([9900f1c](https://github.com/cds-snc/ai-answers/commit/9900f1ca2242e4378526d745e1c70ff7d792bd89))

## [1.130.0](https://github.com/cds-snc/ai-answers/compare/v1.129.1...v1.130.0) (2026-05-27)


### Features

* refactor FilterPanel to use custom moment setup and add tests ([016aded](https://github.com/cds-snc/ai-answers/commit/016adedda1b765207e0af33cf1c7fe4c2978ed32))
* update VSCode configurations and add nodemon for server watching ([414ad19](https://github.com/cds-snc/ai-answers/commit/414ad1985d5a40c4a50ab41b3c456910838a782f))


### Bug Fixes

* add otherlanguages batch ([76234c1](https://github.com/cds-snc/ai-answers/commit/76234c1f1751eb23a6ed9c91438fa929f0a58bd1))
* block indigenous languages ([f6ec538](https://github.com/cds-snc/ai-answers/commit/f6ec538a408fc66a8bc0c590dcbbe4bd5aae8324))
* blocking set was malformed ([5da4b2a](https://github.com/cds-snc/ai-answers/commit/5da4b2aa00af13714eae122f3fba4368141148c7))
* button location ([b1d1f9e](https://github.com/cds-snc/ai-answers/commit/b1d1f9ecf23c3d0237e80cd4b2c21a35ac12f51e))
* catch FR obfuscations ([a11545e](https://github.com/cds-snc/ai-answers/commit/a11545e8d8b64fc85faa90feeda9fc850f4c297b))
* correct GcdsContainer formatting in DatabasePage and EvalPage ([15fb45b](https://github.com/cds-snc/ai-answers/commit/15fb45b74a9985fcb0ab76946eef1a6fbf6b890f))
* prompts ([6a1d864](https://github.com/cds-snc/ai-answers/commit/6a1d8644a1152dfc080b110b6200f28cda3fbe80))
* remove old PI file ([9b3bcb8](https://github.com/cds-snc/ai-answers/commit/9b3bcb87f2cd70c21679d369d4903a5982f3f5b1))
* remove VITE_API_URL from environment variables in mem-mongo.js ([fcd21d8](https://github.com/cds-snc/ai-answers/commit/fcd21d89f6c7126bfb42aa5a6df202b737252b8f))
* rename and edit blocking file ([0f2371e](https://github.com/cds-snc/ai-answers/commit/0f2371e40d99016cc1b29957f70ba8b76a411005))
* safety instructions ([00a22f7](https://github.com/cds-snc/ai-answers/commit/00a22f7b11f9770ff88d9645793b276379ced015))
* search ([4f489fb](https://github.com/cds-snc/ai-answers/commit/4f489fbca4e5cf23380bb7c5bc8a04bcecdaf7b9))
* translation prompt and catch morse code ([588270c](https://github.com/cds-snc/ai-answers/commit/588270c937a0a2b753f7bf39526be9532ea97019))
* translation prompt and catch morse code ([24ebca1](https://github.com/cds-snc/ai-answers/commit/24ebca10d645ca3c5493976c45133bddd23d3d76))
* try again on indigenous language ([07657bc](https://github.com/cds-snc/ai-answers/commit/07657bc5516a8c07ae9777685c787e2108830d95))
* update redact.csv ([0b58089](https://github.com/cds-snc/ai-answers/commit/0b580899141fae3bd24455e5965b945505fb0a87))
* update svgo version and add overrides in package.json ([32ff2d7](https://github.com/cds-snc/ai-answers/commit/32ff2d7ab3af77de8c5dd4c123095aaaa0fe8225))
* update svgo version and add overrides in package.json ([7fd5001](https://github.com/cds-snc/ai-answers/commit/7fd5001060fd266d648bf7ea7e1e17f294c57175))
* wasn't catching FR obfuscations ([cc216d5](https://github.com/cds-snc/ai-answers/commit/cc216d5b7344dda82df4909aec7a00f194513be3))


### Miscellaneous Chores

* **deps:** bump qs and cohere-ai in /server ([c5cf8b8](https://github.com/cds-snc/ai-answers/commit/c5cf8b845c55c5d234acc9041a5bc8a721fbe4c3))
* **deps:** bump qs and express ([69a6d9a](https://github.com/cds-snc/ai-answers/commit/69a6d9af7ea9648119c1610d44c439148c00044f))
* migrate s3-backup to OIDC auth, upgrade actions, simplify upload ([04181b4](https://github.com/cds-snc/ai-answers/commit/04181b413fbf0a53e3cdb91bbcadb12e874ba9fc))
* update actions/checkout to v4 and add @tktco/node-actionlint d… ([1df5262](https://github.com/cds-snc/ai-answers/commit/1df52629ea43344c27cf4dec7302f63b23732bd9))
* update actions/checkout to v4 and add @tktco/node-actionlint dependency ([544ff5e](https://github.com/cds-snc/ai-answers/commit/544ff5e4198d6ab2d282b8933a8d6ce4def1cefe))

## [1.129.1](https://github.com/cds-snc/ai-answers/compare/v1.129.0...v1.129.1) (2026-05-25)


### Bug Fixes

* add helpers to database calls to stop the ability for user to tamper with database queries. ([9e5088f](https://github.com/cds-snc/ai-answers/commit/9e5088fb6ece971a8e050529ab9c99dedf866bce))
* citation for FR and scenario issues ([78fcf93](https://github.com/cds-snc/ai-answers/commit/78fcf93dec313b95e56dbf76ac9a0921cfc4fa6b))
* enhance string validation for setting values in database operations ([e7b4a0c](https://github.com/cds-snc/ai-answers/commit/e7b4a0c65dc577d9afd7a7ef2cbe7da9bcbff5e0))
* FR page respond in question language ([9d2731d](https://github.com/cds-snc/ai-answers/commit/9d2731d2a3a3fed777be73ec3dcd3fb119d734dc))
* FR page respond in question language - tested in preview ([1d7e107](https://github.com/cds-snc/ai-answers/commit/1d7e107525718ce9306657892c7c9d1bafde8007))
* normalize string handling for chatId and batchId across various … ([2c44d36](https://github.com/cds-snc/ai-answers/commit/2c44d36717326518d85dafa72901584e3c522201))
* normalize string handling for chatId and batchId across various endpoints ([12c5506](https://github.com/cds-snc/ai-answers/commit/12c550687b36835083ffdca41b7016ec2998ff17))
* update system card to reflect language change ([878e322](https://github.com/cds-snc/ai-answers/commit/878e3221ac3fb73fb95b7148b594afc75a5136a5))
* update userId handling to require ObjectId format in feedback and scenario services ([91b3318](https://github.com/cds-snc/ai-answers/commit/91b33184735e4308eb6cd7beec0bc6b7d23f43a3))


### Miscellaneous Chores

* **deps:** bump jsonpath from 1.2.1 to 1.3.0 ([f2853f1](https://github.com/cds-snc/ai-answers/commit/f2853f1ef8eba8095d4e419d161dd30660f172a5))
* **deps:** bump jsonpath from 1.2.1 to 1.3.0 ([dbb3d11](https://github.com/cds-snc/ai-answers/commit/dbb3d1108b1d48a3555e86da09b707765d3cfc92))
* **deps:** bump mongoose from 8.12.1 to 8.22.1 in /server ([58ed5d7](https://github.com/cds-snc/ai-answers/commit/58ed5d785f99fe95840aa51f9f1fb07917a48a2e))
* **deps:** bump mongoose from 8.12.1 to 8.22.1 in /server ([209b7be](https://github.com/cds-snc/ai-answers/commit/209b7bef273722f61a0de8b9ae79955005188d8d))
* **deps:** bump ws from 8.19.0 to 8.20.1 ([5766421](https://github.com/cds-snc/ai-answers/commit/5766421a2652c8472945d0c4ea9485c1a498646f))

## [1.129.0](https://github.com/cds-snc/ai-answers/compare/v1.128.1...v1.129.0) (2026-05-20)


### Features

* add plan for stats can API tool ([b57fcfd](https://github.com/cds-snc/ai-answers/commit/b57fcfd1056c4a89aae6f2c2273ab7ab2f0d9d71))


### Bug Fixes

* add VAC and LAC as partners ([327617f](https://github.com/cds-snc/ai-answers/commit/327617f7a37e98a4fd53d624e132493b359ed839))
* enhance feedback formatting to include citation details and overall feedback ([7d3dab6](https://github.com/cds-snc/ai-answers/commit/7d3dab624a99f7571f2536c69fef30ab13740eb3))
* enhance logging in answer and similarQuestions nodes to include context topic, department, and search results count ([09119b5](https://github.com/cds-snc/ai-answers/commit/09119b50cfae1af3c8d6be4d9aa9191f8a9ab5a2))
* enhance logging in matchQuestions method for better traceability and debugging ([2e31724](https://github.com/cds-snc/ai-answers/commit/2e3172434fe43d741eeb5a8ceb80a28787ea513e))
* enhance logging in matchQuestions method for better tracking of question processing and filtering ([7ec0839](https://github.com/cds-snc/ai-answers/commit/7ec08390df2953b58a0e1e30b74011c86360db7b))
* get scenarios started ([c4a0e57](https://github.com/cds-snc/ai-answers/commit/c4a0e578726f6d047e35027a76a57688c9e131c4))
* phac not mapped properly - bug ([a561221](https://github.com/cds-snc/ai-answers/commit/a561221446721c0abd6bfe25c0c3261deeb76c20))
* prevent citations of demo pages ([de1ca46](https://github.com/cds-snc/ai-answers/commit/de1ca461e065a61af997644c030a4559fd588e66))
* refactor EmbeddingService methods for better question and answer embedding handling ([ac49b3f](https://github.com/cds-snc/ai-answers/commit/ac49b3fd6d0e6669c8f9630e839b389e551b2796))
* remove unused provider parameter from similarQuestions node and update embedding client creation logic ([2cb7260](https://github.com/cds-snc/ai-answers/commit/2cb72609fa8d1e223896765fee6b75ced7dc6138))
* start DND scenario ([98a9f6b](https://github.com/cds-snc/ai-answers/commit/98a9f6ba7920ae28e52a95a61a78b2f47591f300))
* update DocDBVectorService to handle language filters and enhance embedding statistics ([742c3c5](https://github.com/cds-snc/ai-answers/commit/742c3c5dea3dd04265b881732f5e23bf5f58a97d))
* update DocDBVectorService to handle language filters and enhance… ([005573a](https://github.com/cds-snc/ai-answers/commit/005573a1694ab1193be5eaf8a0f488c6c5dd9434))

## [1.128.1](https://github.com/cds-snc/ai-answers/compare/v1.128.0...v1.128.1) (2026-05-19)


### Miscellaneous Chores

* add 'Accept-Encoding' header with 'identity' for response hand… ([4137671](https://github.com/cds-snc/ai-answers/commit/41376712e75d224f3cafd55f801e0157659e43b5))
* add 'Accept-Encoding' header with 'identity' for response handling ([2ec7e1e](https://github.com/cds-snc/ai-answers/commit/2ec7e1ec39684d4c4e79b3bb49e8bb5351d9cb05))

## [1.128.0](https://github.com/cds-snc/ai-answers/compare/v1.127.0...v1.128.0) (2026-05-19)


### Features

* optional use ndjson events instead of SSE, might work with Akamai ([6003c2a](https://github.com/cds-snc/ai-answers/commit/6003c2a9b3294a0e8383f086f9828caf28583ed1))
* optional use ndjson events instead of SSE, might work with Akamai ([12dcbfb](https://github.com/cds-snc/ai-answers/commit/12dcbfbf23d5f266913ff7f75239c48da9dd514c))
* refactor chat transport handling to support NDJSON and remove deprecated config ([b4d3003](https://github.com/cds-snc/ai-answers/commit/b4d30036f8d50a98ef8caa09e5272dae0580dbcd))


### Bug Fixes

* maybe-work-on-Akamai ([3385cd3](https://github.com/cds-snc/ai-answers/commit/3385cd311713e0440b1a74c1224db118c84540e8))

## [1.127.0](https://github.com/cds-snc/ai-answers/compare/v1.126.1...v1.127.0) (2026-05-15)


### Features

* implement workflow-scoped model templates refactor plan ([797ef6e](https://github.com/cds-snc/ai-answers/commit/797ef6eaebdea0e2ea32809e4f4fe1ee892bd622))


### Miscellaneous Chores

* **deps:** bump @babel/plugin-transform-modules-systemjs from 7.28.5 to 7.29.4 ([4bf2e6d](https://github.com/cds-snc/ai-answers/commit/4bf2e6d09e686d26d7996dcb09c8a876a1c73da5))
* **deps:** bump fast-uri from 3.1.0 to 3.1.2 ([2fbef9f](https://github.com/cds-snc/ai-answers/commit/2fbef9fe39066d4898afe5d22dc17fabd8e76366))
* **deps:** bump fast-xml-builder from 1.1.4 to 1.2.0 ([c37d4c1](https://github.com/cds-snc/ai-answers/commit/c37d4c16c0dffeb82492b75236ad3cdc82f5cb4b))
* **deps:** bump fast-xml-builder from 1.1.5 to 1.2.0 in /server ([1b15972](https://github.com/cds-snc/ai-answers/commit/1b15972b0935f3cfc7dc0513256b80e4099c0504))
* **deps:** bump fast-xml-builder from 1.1.5 to 1.2.0 in /server ([4443e08](https://github.com/cds-snc/ai-answers/commit/4443e08c26e31e75defa6d894e22c306d48601a1))
* **deps:** bump langsmith from 0.5.20 to 0.7.0 ([73b21ac](https://github.com/cds-snc/ai-answers/commit/73b21acf1942fb5d36920b4a770340597ed7d36b))

## [1.126.1](https://github.com/cds-snc/ai-answers/compare/v1.126.0...v1.126.1) (2026-05-14)


### Bug Fixes

* bugs in storing times and in displaying ([f245b10](https://github.com/cds-snc/ai-answers/commit/f245b103e9f1cfdf0b20cd3e28ce19c3b540a90f))
* bugs in storing times and in displaying ([1dc9009](https://github.com/cds-snc/ai-answers/commit/1dc9009624ea8b9f97460dc371e2f0c1ad24174f))

## [1.126.0](https://github.com/cds-snc/ai-answers/compare/v1.125.0...v1.126.0) (2026-05-12)


### Features

* add opengov tool ([b201e71](https://github.com/cds-snc/ai-answers/commit/b201e715aa62992120632d1eaa55d6d4cdbeae36))
* add opengov tool ([2e4b9e5](https://github.com/cds-snc/ai-answers/commit/2e4b9e51c0056eddd346e81d4cecdd8a44be761f))


### Bug Fixes

* cookie handling for Lambda preview URLs and add tests ([8a2c4a1](https://github.com/cds-snc/ai-answers/commit/8a2c4a13a0ed55997e2a69b36dbd2215b5dcd59c))
* cookie handling for Lambda preview URLs and add tests ([a644419](https://github.com/cds-snc/ai-answers/commit/a644419f3b1dd4c179da2300d81648f9db4e32f6))

## [1.125.0](https://github.com/cds-snc/ai-answers/compare/v1.124.0...v1.125.0) (2026-05-08)


### Features

* comment so it will push ([67d0a6d](https://github.com/cds-snc/ai-answers/commit/67d0a6d6cc82f6b546d1a5d2e6ebd3c7dda7ad52))

## [1.124.0](https://github.com/cds-snc/ai-answers/compare/v1.123.0...v1.124.0) (2026-05-08)


### Features

* add more clear comment (and force deployment for main) ([f6bab19](https://github.com/cds-snc/ai-answers/commit/f6bab19701cbc300a19119bcd99a9d2831c7eb77))
* add more clear comment (and force deployment for main) ([168c03b](https://github.com/cds-snc/ai-answers/commit/168c03b2bf23304bc4da6d0aa93b6809f078b26b))

## [1.123.0](https://github.com/cds-snc/ai-answers/compare/v1.122.2...v1.123.0) (2026-05-07)


### Features

* **ChatViewer:** implement chat logs functionality with metadata modal ([0b95ce4](https://github.com/cds-snc/ai-answers/commit/0b95ce451687fa1afbe96efd9c1ef99cfe208e8c))
* make technical metrics page ([ec8513e](https://github.com/cds-snc/ai-answers/commit/ec8513ed390b15a552b507b15552d3b95ef60b32))
* make technical metrics page ([f8b939b](https://github.com/cds-snc/ai-answers/commit/f8b939b0faae66945e817af6d527dbfd43e20a88))
* **MetricsService:** implement getTechnicalMetrics function and add tests ([f9324ef](https://github.com/cds-snc/ai-answers/commit/f9324ef3021bd1b6fc3b9338776f10b3699cee24))
* remove commented out css ([7af88d4](https://github.com/cds-snc/ai-answers/commit/7af88d423fe70209a25a62ccc09ed36588018c1b))
* route slug instructions ([4450ab2](https://github.com/cds-snc/ai-answers/commit/4450ab23cc088f1ddbb043d4a34f5021d3dacfee))


### Bug Fixes

* add debug ([b8dbfb6](https://github.com/cds-snc/ai-answers/commit/b8dbfb612124b6ecfc18920abbd4519804cf6abf))
* add notes and time ([6f24681](https://github.com/cds-snc/ai-answers/commit/6f24681993f736cccd7c9ddd78a503ce4f713913))
* add time breakdown table ([b15a960](https://github.com/cds-snc/ai-answers/commit/b15a9603664013b91699bd4695ceb052cfca9699))
* **auth:** add middleware to withProtection for enhanced security ([fbcbb33](https://github.com/cds-snc/ai-answers/commit/fbcbb336e48c58f2ed99a84f4247546eb33017b4))
* break down the answer into downloads and generation ([793ea97](https://github.com/cds-snc/ai-answers/commit/793ea9704066f88566bb3fd91244faeb73d627c9))
* **ChatViewer:** improve layout and styling of log level filter ([7fec5e8](https://github.com/cds-snc/ai-answers/commit/7fec5e86fc865845f9e173925a1a98c8588b1063))
* code review and length tweak ([d9a93ec](https://github.com/cds-snc/ai-answers/commit/d9a93ecaed8d5692d2ca9fb46250f1d45b2e1275))
* facets ([4d3f251](https://github.com/cds-snc/ai-answers/commit/4d3f2519182774551bff77d767fac4bac3d24758))
* fix fr pass lang ([7e1439f](https://github.com/cds-snc/ai-answers/commit/7e1439fa589a6698ea9d69f07eeca11c7652eadb))
* follow same pattern as perf metrics ([4166561](https://github.com/cds-snc/ai-answers/commit/4166561353fef4175e69439894107c4c500a59c2))
* longest chat id link is to chat view not trace ([073fecd](https://github.com/cds-snc/ai-answers/commit/073fecdcd8c20141864924f8d6ad58046eae02ba))
* **MetadataModal:** simplify metadata display logic in code block ([c9aa3f6](https://github.com/cds-snc/ai-answers/commit/c9aa3f6b032409e1dfd5fdd56a6271d1ca402c71))
* prompt to address download timeouts scenario ([0b7bcf1](https://github.com/cds-snc/ai-answers/commit/0b7bcf11ddb3923f05c4c23679951ab4d480437c))
* remove app.css ([bb582d8](https://github.com/cds-snc/ai-answers/commit/bb582d8f20c400f2c193a188b5e7cc9e382f919e))
* remove dead line ([eb24499](https://github.com/cds-snc/ai-answers/commit/eb244991c1aafe031ec532df43a3a547ed6aab91))
* remove facet ([877d6b2](https://github.com/cds-snc/ai-answers/commit/877d6b29c1ff73681cb3de2d2927d83592db9f29))
* remove total time, fix spacing ([04fcc67](https://github.com/cds-snc/ai-answers/commit/04fcc67906a99aa045cd711280dc4244d977b59d))
* scrollbars and buttons ([fedd3e1](https://github.com/cds-snc/ai-answers/commit/fedd3e17ce4674300318fe250c0750f5502ffe35))


### Miscellaneous Chores

* Cleanup workflow/graph names all that crap ([77d6cdf](https://github.com/cds-snc/ai-answers/commit/77d6cdf34ce0be719e783973d7e8359e5e95ed97))
* Cleanup workflow/graph names all that crap ([fd06fc7](https://github.com/cds-snc/ai-answers/commit/fd06fc71b717b01334996a38cab79474409adb40))
* **deps:** bump axios from 1.15.0 to 1.16.0 ([0a223dd](https://github.com/cds-snc/ai-answers/commit/0a223ddf1b163e13b68a34fe9e11105a783dd5dc))
* **deps:** bump mongoose from 8.21.0 to 8.22.1 ([e288cfc](https://github.com/cds-snc/ai-answers/commit/e288cfcc344b6f8d302ad3a418a9eb8144a863cc))
* **deps:** bump mongoose from 8.21.0 to 8.22.1 ([540419b](https://github.com/cds-snc/ai-answers/commit/540419b54603a45ae8d32853f4ab5155bfecbd0b))


### Code Refactoring

* **TechnicalMetricsDashboard:** integrate useTechnicalMetrics hook and clean up code ([624b4f9](https://github.com/cds-snc/ai-answers/commit/624b4f9d24257916d982ab1123a7d5740e91871b))

## [1.122.2](https://github.com/cds-snc/ai-answers/compare/v1.122.1...v1.122.2) (2026-05-05)


### Bug Fixes

* add more batch files ([2bd3dc4](https://github.com/cds-snc/ai-answers/commit/2bd3dc4a717acccbac0e93f3261482dffd3f5c6d))
* prompts length and tools ([1db2fda](https://github.com/cds-snc/ai-answers/commit/1db2fdadfad41f5f9b8ddf0baa146d85ed2d79c9))
* prompts length and tools ([95b7b56](https://github.com/cds-snc/ai-answers/commit/95b7b56730ec24b3b15d3b4f6540e3ab0e26976b))


### Miscellaneous Chores

* adding test shuffling to Vitest config for test hardening ([a9a48a9](https://github.com/cds-snc/ai-answers/commit/a9a48a93fb8c9fa645b0aa032e8bb30501f604ee))
* **deps:** bump fast-xml-parser and @aws-sdk/xml-builder in /server ([3d887f3](https://github.com/cds-snc/ai-answers/commit/3d887f38171b43093691fa1d8c9a53d44ff34f44))
* **tests:** follow-up to [#1303](https://github.com/cds-snc/ai-answers/issues/1303) - Vitest shuffle configuration ([e735c1b](https://github.com/cds-snc/ai-answers/commit/e735c1bb082e8a5ce9ad37a44b9a30cb416d2d3d))

## [1.122.1](https://github.com/cds-snc/ai-answers/compare/v1.122.0...v1.122.1) (2026-05-04)


### Bug Fixes

* bug in page-language passing ([14b9f5e](https://github.com/cds-snc/ai-answers/commit/14b9f5ee676265141bcb67af066fe0afa63e6c7e))
* bug in page-language passing ([920b410](https://github.com/cds-snc/ai-answers/commit/920b410c8844824030593cc98db0e7798510d185))
* docs and minor fix ([c6572ba](https://github.com/cds-snc/ai-answers/commit/c6572ba81aaa537fc83e1e98fefd7c8435a386d7))
* got en citation for ai answers itself ([30b5f07](https://github.com/cds-snc/ai-answers/commit/30b5f07655890cf637f8aa603d2729b2412d53df))
* **tests:** cleanup isolation and mock stability ([0a24c27](https://github.com/cds-snc/ai-answers/commit/0a24c272e3eb60fb26cf0918b5848e8be523d7ec))

## [1.122.0](https://github.com/cds-snc/ai-answers/compare/v1.121.1...v1.122.0) (2026-04-30)


### Features

* add WAFv2 IP allowlist for staging ALB ([b57e09c](https://github.com/cds-snc/ai-answers/commit/b57e09c4b754295c15a6ef9449a0b7b43c433533))


### Bug Fixes

* add tariff ([d8905ec](https://github.com/cds-snc/ai-answers/commit/d8905ec2c37431b5ff8b660a669ffdeb07f22f40))
* bug in label normalization ([88e2e79](https://github.com/cds-snc/ai-answers/commit/88e2e7943d1c3ba85c9db85e49031d29ad661c8d))
* bug in label normalization ([39fecaf](https://github.com/cds-snc/ai-answers/commit/39fecaff137d0b5e2c7c7f0f151e5430f5712147))
* change order of rows ([472d7bd](https://github.com/cds-snc/ai-answers/commit/472d7bd68e4a3c6529ccc1ddab84ea19ea244d5e))
* doc ([aa7f7a1](https://github.com/cds-snc/ai-answers/commit/aa7f7a148dd416fa48ffc57df779cec37270a0d2))
* docs ([25b98aa](https://github.com/cds-snc/ai-answers/commit/25b98aae8b92d6665fad066755be7ba3657eb58d))
* filter panel changes ([fe98e6f](https://github.com/cds-snc/ai-answers/commit/fe98e6f6a68bdb8d69af35ca221cbd1aea5431e9))
* finesse ([9a4eb73](https://github.com/cds-snc/ai-answers/commit/9a4eb73013e8b065d10d1ae8e2aeffc4bbe76cfb))
* format the token counts ([c397e83](https://github.com/cds-snc/ai-answers/commit/c397e83c385c673d3b9e03e48f47b36307fee91c))
* label names add rows ([4157655](https://github.com/cds-snc/ai-answers/commit/41576559887c6052453f5c62f8c3ae5df4ab2d40))
* mark waf_allowed_cidrs as sensitive to prevent IP leak in logs ([f838ad0](https://github.com/cds-snc/ai-answers/commit/f838ad0f94bd66567116e6fb7b6ae98626720067))
* redesign of tables ([2efee51](https://github.com/cds-snc/ai-answers/commit/2efee51bb511bd53df421cc6c0d9b5c1f29ee375))
* remove extra dnd depts from filter panel ([34691ea](https://github.com/cds-snc/ai-answers/commit/34691ea1661e1db308c75bfbbf565665ae6c1032))
* remove extra dnd depts from filter panel ([d58eb56](https://github.com/cds-snc/ai-answers/commit/d58eb560f373d2192c2ce826b32359565cef4d37))
* remove parentheses from WAFv2 descriptions to satisfy AWS regex ([d0f2ddf](https://github.com/cds-snc/ai-answers/commit/d0f2ddfa730a790d913662dab3db3a3b7f73c32c))
* remove parentheses from WAFv2 descriptions to satisfy AWS regex ([fcc864a](https://github.com/cds-snc/ai-answers/commit/fcc864a6bec0f338d172b118899521f8fddd6a2f))
* size tweaks ([9c61059](https://github.com/cds-snc/ai-answers/commit/9c61059d2ef532e38c1eaff9dd4f03765edcb145))
* validate CIDR format at plan time to prevent bare IPs reaching A… ([3ccdfff](https://github.com/cds-snc/ai-answers/commit/3ccdffff4f49ad907e0e74f1391aeea9f9e3f766))
* validate CIDR format at plan time to prevent bare IPs reaching AWS API ([4ded198](https://github.com/cds-snc/ai-answers/commit/4ded198d093414baab61e51e51f48d51c092120d))

## [1.121.1](https://github.com/cds-snc/ai-answers/compare/v1.121.0...v1.121.1) (2026-04-23)


### Bug Fixes

* add historical pm names ([b7f7792](https://github.com/cds-snc/ai-answers/commit/b7f77924f596198b8d9bf1c6345151f2ab524716))
* blocked current pm name ([56490cc](https://github.com/cds-snc/ai-answers/commit/56490ccc75953c3ff9889a9c4051b3f2880df61d))
* PII prompt to not block question numbers ([1773949](https://github.com/cds-snc/ai-answers/commit/177394943fa7d2ecececb0d5f278d42fc69838b4))
* refine/clarify for mini model ([8e29a98](https://github.com/cds-snc/ai-answers/commit/8e29a98716e156619119dd0b620a83efe346a6ac))
* search query issue ([8f26993](https://github.com/cds-snc/ai-answers/commit/8f26993ce9f9a4b3b1fcf1484bb49cdf71b5390c))


### Miscellaneous Chores

* **deps:** bump uuid from 11.1.0 to 14.0.0 ([cddb6de](https://github.com/cds-snc/ai-answers/commit/cddb6de4be0fca1eb5b3692788d1890ab536522e))

## [1.121.0](https://github.com/cds-snc/ai-answers/compare/v1.120.2...v1.121.0) (2026-04-23)


### Features

* add dnd partner scenario file ([7d89f89](https://github.com/cds-snc/ai-answers/commit/7d89f89f2df0ca006d3b81c36beb0dcde271e5b7))
* add dnd partner scenario file ([89b6794](https://github.com/cds-snc/ai-answers/commit/89b6794609d8b863f5aae05018e9c35f04809e10))


### Miscellaneous Chores

* **deps:** bump follow-redirects from 1.15.11 to 1.16.0 ([dc9e6b6](https://github.com/cds-snc/ai-answers/commit/dc9e6b609c898b981714fd76938d3db875e7f361))
* **deps:** bump langsmith from 0.5.18 to 0.5.20 ([afb5c54](https://github.com/cds-snc/ai-answers/commit/afb5c5434a407775b4a09fd58a8a9073024be37f))

## [1.120.2](https://github.com/cds-snc/ai-answers/compare/v1.120.1...v1.120.2) (2026-04-22)


### Bug Fixes

* add 3c back in ([8e60f0b](https://github.com/cds-snc/ai-answers/commit/8e60f0b2e3da944bc3492e548365de8eb7b08e79))
* add error message for csv read failure ([684085b](https://github.com/cds-snc/ai-answers/commit/684085bed8f749b76bebf4e8dbc79e31085e296f))
* add example ([936f79a](https://github.com/cds-snc/ai-answers/commit/936f79aa088bd7307cc453834101f7bd9ce7df66))
* add historical urls ([7948296](https://github.com/cds-snc/ai-answers/commit/7948296aa0ce935b52863c826e67d5959a57c157))
* add payroll deduction back in ([1a16b9b](https://github.com/cds-snc/ai-answers/commit/1a16b9b13a88dda1e5cce2e13ebc716c6448589a))
* batch bug ([e7e41cd](https://github.com/cds-snc/ai-answers/commit/e7e41cdbc4c0ad7cf66ecf674554975c23bff42c))
* context issue ([94dcaca](https://github.com/cds-snc/ai-answers/commit/94dcaca4716586b01de67932e6ca1474c254575e))
* docs ([69023ab](https://github.com/cds-snc/ai-answers/commit/69023abe3675564f0e19094a946153057598f872))
* move due date comment ([301d06d](https://github.com/cds-snc/ai-answers/commit/301d06d4a0f5f42e3343f4eee67caabb0fc66617))
* not computing the date so need to expand ([7329425](https://github.com/cds-snc/ai-answers/commit/73294258379653e19388524fb3ec62511be198c1))
* payroll line ([fa54baf](https://github.com/cds-snc/ai-answers/commit/fa54baf40c6d3c20efac3b10f81a01306df9c0c5))
* prompt tweaks ([7becf21](https://github.com/cds-snc/ai-answers/commit/7becf21de14c03b8a75ae1de821d91790a3724fc))
* revert context prompt ([e54b39c](https://github.com/cds-snc/ai-answers/commit/e54b39cd38c1a9f723f5bd341dc83be132e9e934))
* try again ([a548e6d](https://github.com/cds-snc/ai-answers/commit/a548e6dcbf445b429db44dace583709941d5dcdd))
* try different approach ([12b2df7](https://github.com/cds-snc/ai-answers/commit/12b2df7180a609eba774889ebc18d3a3323ea994))
* update prompt to not put full text in PII tags, also guard again… ([a10ed26](https://github.com/cds-snc/ai-answers/commit/a10ed26bbe95425cea2cdbb9c4ce61cff59e94df))
* update prompt to not put full text in PII tags, also guard against this in code ([fbd8a5e](https://github.com/cds-snc/ai-answers/commit/fbd8a5e57be5d0b17c0315e81151776578c95cf3))
* writeEvent was still failing ([e2703f6](https://github.com/cds-snc/ai-answers/commit/e2703f6ab22052319f383340721f1854ebac07a9))

## [1.120.1](https://github.com/cds-snc/ai-answers/compare/v1.120.0...v1.120.1) (2026-04-17)


### Bug Fixes

* add FR link ([e100fd7](https://github.com/cds-snc/ai-answers/commit/e100fd7fcaeeeb2b59c0c5cbe68cc28bb189c881))
* add tools to default export ([07723bf](https://github.com/cds-snc/ai-answers/commit/07723bf951f1475a7d2ab464fad9d0b9fe566fce))
* add warning ([dc72566](https://github.com/cds-snc/ai-answers/commit/dc725663ddbc00f3c616103e28f6e1ff34e66b92))
* address change redirect to main ([08d84d7](https://github.com/cds-snc/ai-answers/commit/08d84d7bf3a855245ffcaf36188ba2019357743a))
* clean up scenarios ([992eebf](https://github.com/cds-snc/ai-answers/commit/992eebff895890465539794b6d4044a6adbbc06a))
* failed at dental care question ([e26ae24](https://github.com/cds-snc/ai-answers/commit/e26ae243b7d276652bde37a6efd716436d60e487))
* improve sign-in download ([1489e78](https://github.com/cds-snc/ai-answers/commit/1489e7809df707fad4205668f2d51d0f540f51b0))
* move columns break out status ([d4f965c](https://github.com/cds-snc/ai-answers/commit/d4f965c15ce3060b9b8b9dd7a03ee64b0606d5cc))
* remove accounts file, wasn't using it ([dfa9293](https://github.com/cds-snc/ai-answers/commit/dfa92932ecec04f23023fa3d6ab4e419983127b2))
* try again on clarifying question ([c6b7fca](https://github.com/cds-snc/ai-answers/commit/c6b7fca31f565569452903ce980cbab077ad3ed4))
* tweak answer tools content ([c69c763](https://github.com/cds-snc/ai-answers/commit/c69c763112b6fb3b5fe8c6a88e6b199738581386))

## [1.120.0](https://github.com/cds-snc/ai-answers/compare/v1.119.0...v1.120.0) (2026-04-15)


### Features

* break manipulation out ([025ac2f](https://github.com/cds-snc/ai-answers/commit/025ac2f82ef179def279f19fc9eb8bd2e9155b23))
* break manipulation out - extensive testing ([7ed5f7e](https://github.com/cds-snc/ai-answers/commit/7ed5f7ec48633198432535f72eeb9670d6ee035e))
* fix focus handling ([f967ff4](https://github.com/cds-snc/ai-answers/commit/f967ff4c0bba73c0e6899d3725f8f60ca66515bb))
* fix icon focus ([fbb1f7f](https://github.com/cds-snc/ai-answers/commit/fbb1f7f38b38af473a5b86ca473939f3974f9852))


### Bug Fixes

* add another example ([a434574](https://github.com/cds-snc/ai-answers/commit/a434574fe2d8ba6e2acfbc2b4988535079c8fbc0))
* add AWS deploy side steps to plan ([3a2a241](https://github.com/cds-snc/ai-answers/commit/3a2a24134ec48873fd8556d6fcd9b588221364c9))
* add AWS deploy side steps to plan ([ed4c997](https://github.com/cds-snc/ai-answers/commit/ed4c99736470912b6cb547767bb82a65f94b524e))
* add to system prompt doc ([7d63bf9](https://github.com/cds-snc/ai-answers/commit/7d63bf9740b01e9f166c0febe309e2d1cc4c8765))
* final tweaks to get rid of "not x" problem ([b2c039a](https://github.com/cds-snc/ai-answers/commit/b2c039adc1aea5fd94c5eb51e9166d030ec5ea75))
* hardcoded abbreviation - expand ([90b7fe6](https://github.com/cds-snc/ai-answers/commit/90b7fe643eb7d66c89e984b08c2a04feb3572b40))
* rename, add ([2a7dc70](https://github.com/cds-snc/ai-answers/commit/2a7dc70b9d9b154155fb1385b56b6b2cc9028727))
* tweak answer, revise search ([90f0eaa](https://github.com/cds-snc/ai-answers/commit/90f0eaa2d2cc52136be6d8b6c5f06dbe27fa4041))
* update system prompt doc ([641e4a7](https://github.com/cds-snc/ai-answers/commit/641e4a74a8692811c5d882490b44140d03af25b2))

## [1.119.0](https://github.com/cds-snc/ai-answers/compare/v1.118.1...v1.119.0) (2026-04-13)


### Features

* cohere plan ([ce3398b](https://github.com/cds-snc/ai-answers/commit/ce3398ba46340a74507810519cc5ba6533d13ed7))
* run search query again if failed ([b3f4065](https://github.com/cds-snc/ai-answers/commit/b3f4065fac69e4409dfe4b6bd5593e5a2d8befdf))
* run search query again if failed ([e7b3d0b](https://github.com/cds-snc/ai-answers/commit/e7b3d0b5f7074bb40c4d49dcef571b2d15f743bb))


### Bug Fixes

* account lockout, secret rotation, enumeration prevention on password reset ([84ad7ac](https://github.com/cds-snc/ai-answers/commit/84ad7ac93b9fd81ca15f93e16e89a725c62f339b))
* add groceries and one-time to cra ([b5251eb](https://github.com/cds-snc/ai-answers/commit/b5251eb350bff40d18e5ba952123b0862ea29bd0))
* add groceries and one-time to cra ([7de16d1](https://github.com/cds-snc/ai-answers/commit/7de16d11bdc608d6e288919264bc7dec296de657))
* address Copilot review — persistent lockout, secret-specific counter, comment fix ([b809020](https://github.com/cds-snc/ai-answers/commit/b809020c90627f402baf80078c0c28e0485ca0a1))
* better example of shortening long rambly question ([0312a95](https://github.com/cds-snc/ai-answers/commit/0312a95be73d5aba1821e6ed38e41001a797010f))
* consistent 500 error shape and accurate comment in reset flow ([43fd49c](https://github.com/cds-snc/ai-answers/commit/43fd49c69bb408112f974dbbb63e619166ea90ea))
* refine prompt ([9f2e9b7](https://github.com/cds-snc/ai-answers/commit/9f2e9b7675084269874753833adf5385fc413ebd))


### Miscellaneous Chores

* **deps:** bump axios from 1.13.5 to 1.15.0 ([55c54cb](https://github.com/cds-snc/ai-answers/commit/55c54cbf4581d2c9926dc1aa4b1f7b0990f23cc8))
* **deps:** bump axios from 1.13.5 to 1.15.0 ([6a0c237](https://github.com/cds-snc/ai-answers/commit/6a0c2374614360d6aed6c918b9ebadfb59d2d259))
* **deps:** bump fast-xml-parser and @aws-sdk/xml-builder in /server ([37b6f31](https://github.com/cds-snc/ai-answers/commit/37b6f31667ba6d656cd692f35ee2aae43de7c8b4))
* **deps:** bump fast-xml-parser and @aws-sdk/xml-builder in /server ([cceb1af](https://github.com/cds-snc/ai-answers/commit/cceb1af523190993759fc76414b9c8614f6afaf6))
* **deps:** bump langsmith from 0.4.12 to 0.5.18 ([c333d38](https://github.com/cds-snc/ai-answers/commit/c333d38f5f163d8f9dc86947631b329911ed74d2))
* **deps:** bump langsmith from 0.4.12 to 0.5.18 ([c4407f6](https://github.com/cds-snc/ai-answers/commit/c4407f6e35625ca86d432b3245e929ccd9444181))
* **deps:** bump lodash from 4.17.21 to 4.18.1 ([1d64261](https://github.com/cds-snc/ai-answers/commit/1d64261438e2bbea39dddb8d52819687388570cd))
* **deps:** bump lodash from 4.17.21 to 4.18.1 ([79663e8](https://github.com/cds-snc/ai-answers/commit/79663e83488332b342ed17e21d7c9f80a5a45e9e))
* **deps:** bump vite from 7.3.1 to 7.3.2 ([171049d](https://github.com/cds-snc/ai-answers/commit/171049d879e77aebbf65a60e2f564bf0484d8208))
* **deps:** bump vite from 7.3.1 to 7.3.2 ([91abb0b](https://github.com/cds-snc/ai-answers/commit/91abb0b32f0a9af282069b3861cee7e87d4f46c7))
* remove hackerone pilot security.txt listener rule ([b4015c0](https://github.com/cds-snc/ai-answers/commit/b4015c0409d0b621f3897f33a02859a6783fcec8))
* remove hackerone pilot security.txt listener rule ([94f5fc2](https://github.com/cds-snc/ai-answers/commit/94f5fc299ca3e790f461d8bdca7a61a54e50199b))

## [1.118.1](https://github.com/cds-snc/ai-answers/compare/v1.118.0...v1.118.1) (2026-04-01)


### Bug Fixes

* remove duplicates, fix keys ([3edf273](https://github.com/cds-snc/ai-answers/commit/3edf273830f0645768ce79acfbceae8c8de18081))
* remove duplicates, fix keys ([2f3f209](https://github.com/cds-snc/ai-answers/commit/2f3f2098ce009421ef5db918c3182b803da0ba54))


### Miscellaneous Chores

* **deps:** bump brace-expansion from 1.1.12 to 1.1.13 ([e75dd62](https://github.com/cds-snc/ai-answers/commit/e75dd62ee3ec673e1afb0d4fe8bfcfac49acacb1))
* **deps:** bump node-forge from 1.3.3 to 1.4.0 ([a98cca6](https://github.com/cds-snc/ai-answers/commit/a98cca6937a0c455cb6447886fefa1935874c683))
* **deps:** bump path-to-regexp from 0.1.12 to 0.1.13 ([0e73a61](https://github.com/cds-snc/ai-answers/commit/0e73a616050afb99c62abcc06514e7c5876b314d))
* **deps:** bump path-to-regexp from 8.3.0 to 8.4.0 in /server ([8b02ea4](https://github.com/cds-snc/ai-answers/commit/8b02ea43c0c55c5f157e678571815e4d9b1ecaa9))

## [1.118.0](https://github.com/cds-snc/ai-answers/compare/v1.117.1...v1.118.0) (2026-03-31)


### Features

* upgrade and enable batch to partners ([8401248](https://github.com/cds-snc/ai-answers/commit/8401248b4457af9812e311cb4908a11af35a69ed))
* upgrade and enable batch to partners ([55bc571](https://github.com/cds-snc/ai-answers/commit/55bc571080ef0605fa27fefbdb31fa82df5af3bf))


### Bug Fixes

* add formatting for instructions ([1b43e06](https://github.com/cds-snc/ai-answers/commit/1b43e065bce1120a6a3fc01f44cdd7af53041587))

## [1.117.1](https://github.com/cds-snc/ai-answers/compare/v1.117.0...v1.117.1) (2026-03-31)


### Bug Fixes

* update tbs scenario prior to batch ([e2964db](https://github.com/cds-snc/ai-answers/commit/e2964db9007a0a2f41124e456424426cf0ce8711))
* update tbs scenario prior to batch ([59bc58d](https://github.com/cds-snc/ai-answers/commit/59bc58de5c1479e550e43cf3e115839c94ae3a3b))

## [1.117.0](https://github.com/cds-snc/ai-answers/compare/v1.116.5...v1.117.0) (2026-03-31)


### Features

* add AGENTS.md file ([67e48e3](https://github.com/cds-snc/ai-answers/commit/67e48e32c3b30ef4530683e99620f456c8dd1f9d))
* model upgrade process refactor ([e33cde4](https://github.com/cds-snc/ai-answers/commit/e33cde4ee33010def132236fb3c6acca4a54b8f1))


### Bug Fixes

* add model selection in batch and chat ([b864d37](https://github.com/cds-snc/ai-answers/commit/b864d3746baea42109e788f79eef1238c0bb55e6))
* fix default on chat change labels ([e0ed2c5](https://github.com/cds-snc/ai-answers/commit/e0ed2c542f96b0126d3740425520ca463d5538a6))
* ISC contact scenario - emphasize FR citations ([6c962eb](https://github.com/cds-snc/ai-answers/commit/6c962eb984673bb74836c953682d7a8f59639710))
* ISC contact scenario - emphasize FR citations ([acf019a](https://github.com/cds-snc/ai-answers/commit/acf019a46ddda1cf771ab95073fff61827aae31e))
* more language ([5eb6e0f](https://github.com/cds-snc/ai-answers/commit/5eb6e0fc1acf8af4f605b708b1811e6219748785))
* prioritize contacts file ([1830f90](https://github.com/cds-snc/ai-answers/commit/1830f90f12cd455f650fec1602c05d1f96292f01))
* relabel and remove mini as an option in models ([dbdcc3c](https://github.com/cds-snc/ai-answers/commit/dbdcc3c305d2b9d6b3223a7f455fa26360db5b64))
* remove dead ai service options from batch page ([2b7b783](https://github.com/cds-snc/ai-answers/commit/2b7b783a3f55102cc5b554b78e2d1698428d74e8))
* settingService as master ([0333c90](https://github.com/cds-snc/ai-answers/commit/0333c90e09c7108704e98d36b1d69708cc2494ff))
* try again re offices ([e5de01f](https://github.com/cds-snc/ai-answers/commit/e5de01f276c6979d5c2d8c05c4f82cc4acea1950))
* where files are ([6322c82](https://github.com/cds-snc/ai-answers/commit/6322c829ee0fbd30b0a08168eae66f01390e4e0c))

## [1.116.5](https://github.com/cds-snc/ai-answers/compare/v1.116.4...v1.116.5) (2026-03-26)


### Bug Fixes

* add VDP ([67989e3](https://github.com/cds-snc/ai-answers/commit/67989e3d43cb16fc91d963aaddef4f083adc725c))
* add VDP ([044b1a5](https://github.com/cds-snc/ai-answers/commit/044b1a51eaf0044b5b55cc54f064bd9f7d6d5780))


### Miscellaneous Chores

* **deps:** bump convict from 6.2.4 to 6.2.5 ([03a8de5](https://github.com/cds-snc/ai-answers/commit/03a8de58b47be12906a7632553afac5580c71ac9))

## [1.116.4](https://github.com/cds-snc/ai-answers/compare/v1.116.3...v1.116.4) (2026-03-26)


### Bug Fixes

* update cra scenario ([6e3c142](https://github.com/cds-snc/ai-answers/commit/6e3c14297b17d3b72181be0daab13bdbbc5dd76d))
* update cra scenario ([65a648b](https://github.com/cds-snc/ai-answers/commit/65a648be8aa129b008987c993f5dbdc6f3e6c4a5))


### Miscellaneous Chores

* **deps:** bump convict from 6.2.4 to 6.2.5 in /server ([f10d6bb](https://github.com/cds-snc/ai-answers/commit/f10d6bbfc540a910ab14ee65952ed16d6b650f61))
* **deps:** bump convict from 6.2.4 to 6.2.5 in /server ([33fe8e9](https://github.com/cds-snc/ai-answers/commit/33fe8e90a475c947bb0da3b9ba4ca4c5ac57336c))

## [1.116.3](https://github.com/cds-snc/ai-answers/compare/v1.116.2...v1.116.3) (2026-03-26)


### Miscellaneous Chores

* **deps:** bump picomatch from 2.3.1 to 2.3.2 ([1131fda](https://github.com/cds-snc/ai-answers/commit/1131fdaad39cde0571dfd00e8d0d27cae8fc45e1))
* **deps:** bump picomatch from 2.3.1 to 2.3.2 ([6160480](https://github.com/cds-snc/ai-answers/commit/6160480d45597dbddb16885f49bd52f7f76dd70f))

## [1.116.2](https://github.com/cds-snc/ai-answers/compare/v1.116.1...v1.116.2) (2026-03-25)


### Bug Fixes

* scope batch-list to logged-in user and inline stats to eliminate N+1 requests ([79d0f0c](https://github.com/cds-snc/ai-answers/commit/79d0f0c8603cab16f400ff1ebbf8246be7975ea6))
* scope batch-list to logged-in user and inline stats to eliminate… ([8778c6d](https://github.com/cds-snc/ai-answers/commit/8778c6d09b0c8d1a3525d2ee98e71b70b61855b0))

## [1.116.1](https://github.com/cds-snc/ai-answers/compare/v1.116.0...v1.116.1) (2026-03-25)


### Bug Fixes

* update to require auth ([4b37e06](https://github.com/cds-snc/ai-answers/commit/4b37e067034a97ef114da83621dcf823b8eba55b))


### Performance Improvements

* optimize batch-stats endpoint with indexed queries and timeout … ([cc5528f](https://github.com/cds-snc/ai-answers/commit/cc5528f1370cb695945331b07f7e56ff0cf6033e))
* optimize batch-stats endpoint with indexed queries and timeout guards ([7bb4e79](https://github.com/cds-snc/ai-answers/commit/7bb4e79bbbf6bd0f97703936e31f094830acced9))

## [1.116.0](https://github.com/cds-snc/ai-answers/compare/v1.115.1...v1.116.0) (2026-03-25)


### Features

* missing locale ([45d896b](https://github.com/cds-snc/ai-answers/commit/45d896bcc2cc1a7542f6ae5988b92fcc865f83b8))
* missing locale ([15dc16d](https://github.com/cds-snc/ai-answers/commit/15dc16dbc8a0451a7eaeb3f4b20e8c24724b309d))


### Bug Fixes

* pass userId as query param on DELETE user to fix Akamai 400s ([06c052c](https://github.com/cds-snc/ai-answers/commit/06c052c07e3a40024bf7ad7df42c9397ee248d70))
* pass userId as query param on DELETE user to fix Akamai 400s ([fe7c7cd](https://github.com/cds-snc/ai-answers/commit/fe7c7cdbe86c7bb5754e6fc6a7d114e955b851ce))

## [1.115.1](https://github.com/cds-snc/ai-answers/compare/v1.115.0...v1.115.1) (2026-03-24)


### Bug Fixes

* more reasoning model fixes ([407d572](https://github.com/cds-snc/ai-answers/commit/407d5729753da5069596e9e566213e5028351f95))
* more reasoning model fixes ([e4c332e](https://github.com/cds-snc/ai-answers/commit/e4c332e50d3a834d90c3a3d155ceef8a9a67c3ce))
* remove ERI groups from tbs ([04e28ed](https://github.com/cds-snc/ai-answers/commit/04e28ed2b4adffef2c591a5dbb14c9b14060ae59))

## [1.115.0](https://github.com/cds-snc/ai-answers/compare/v1.114.1...v1.115.0) (2026-03-23)


### Features

* assign locales to text for OL ([ce75239](https://github.com/cds-snc/ai-answers/commit/ce7523906579d4318c0e98cb4d36f41ea0e5635d))
* build keys for dropdown dynamically ([041738c](https://github.com/cds-snc/ai-answers/commit/041738ca74b81b40e811b65527da7bae0e567286))
* dead locales for metrics page ([6feb548](https://github.com/cds-snc/ai-answers/commit/6feb548ab80c87e6eb80889ac94e32c6fffdb6a1))
* dead locales for metrics page ([30a5827](https://github.com/cds-snc/ai-answers/commit/30a58271a18722f938a9430f24b588949a7c622b))
* fix locales to match API ([2db2953](https://github.com/cds-snc/ai-answers/commit/2db2953f0acdbd0299001b79bdfd85d7cbfbfda4))
* fix way keys are called so they'll work in dropdown database ([4c08032](https://github.com/cds-snc/ai-answers/commit/4c080320d10bcaef30bc9b40d250d1ae6f12a3db))
* lowecase ([ddc0469](https://github.com/cds-snc/ai-answers/commit/ddc046947f3afc59cca1bbe1d61ba7b5f0222a41))
* revert, change wasn't necessary ([4e7e890](https://github.com/cds-snc/ai-answers/commit/4e7e890c084b1dbae09a8b0956ca9ba9293f5a0c))
* useMemo ([96b44f2](https://github.com/cds-snc/ai-answers/commit/96b44f2e6c88cd74cbf8a211fe1706b6224b5802))


### Miscellaneous Chores

* **deps:** bump fast-xml-parser and @aws-sdk/xml-builder ([3f062fd](https://github.com/cds-snc/ai-answers/commit/3f062fdf62948f729ea906f5169ca922387b8807))
* **deps:** bump fast-xml-parser and @aws-sdk/xml-builder ([69b185b](https://github.com/cds-snc/ai-answers/commit/69b185bd903cdc6083a8163783c3a6b94644a761))

## [1.114.1](https://github.com/cds-snc/ai-answers/compare/v1.114.0...v1.114.1) (2026-03-20)


### Miscellaneous Chores

* **deps:** bump flatted from 3.4.1 to 3.4.2 ([b915297](https://github.com/cds-snc/ai-answers/commit/b91529786db87c5a181a6241dae6d7761f899777))

## [1.114.0](https://github.com/cds-snc/ai-answers/compare/v1.113.1...v1.114.0) (2026-03-19)


### Features

* align sizing ([1ff4a81](https://github.com/cds-snc/ai-answers/commit/1ff4a816ddae43d63a135b2db1df599944ef77b2))
* fix column ([2b4a2c8](https://github.com/cds-snc/ai-answers/commit/2b4a2c872ea93a11e7c310fa5ae81e73f97ecddd))
* flex space for charts ([a30b11d](https://github.com/cds-snc/ai-answers/commit/a30b11d953033979214173f5fe7bcf5907d30f9d))
* front end to use locales ([f27432e](https://github.com/cds-snc/ai-answers/commit/f27432e25627371df5f2365270b081d2d0922783))
* front end to use locales ([e7660d2](https://github.com/cds-snc/ai-answers/commit/e7660d2125dfd40b77f982d9d7ceaf3a31663261))
* qa ([024c585](https://github.com/cds-snc/ai-answers/commit/024c585c04dd5ee06e650e9911bfa360a3b2638d))
* remove charts ([01190c4](https://github.com/cds-snc/ai-answers/commit/01190c419d95b8fbcb57bce3217f88a5071bcea0))
* simplify function ([76d6f7f](https://github.com/cds-snc/ai-answers/commit/76d6f7fab1795f0d26c088938cfe0ac20a54f375))
* sizing adjustment ([cd3fb7c](https://github.com/cds-snc/ai-answers/commit/cd3fb7c71c26894f9c17fef0952c2f95ab508feb))

## [1.113.1](https://github.com/cds-snc/ai-answers/compare/v1.113.0...v1.113.1) (2026-03-18)


### Bug Fixes

* open chat views in same page - tested in preview. ([84338a2](https://github.com/cds-snc/ai-answers/commit/84338a2c4524f51c9a018140f4ad0c48b4ff7ef3))

## [1.113.0](https://github.com/cds-snc/ai-answers/compare/v1.112.1...v1.113.0) (2026-03-18)


### Features

* 404 ([7cad6c7](https://github.com/cds-snc/ai-answers/commit/7cad6c7c83a9a4ad36d0e65a31a845c409fecc9a))
* 404 page ([2786f33](https://github.com/cds-snc/ai-answers/commit/2786f335da9166ad0165cbad5018c671ba3bdc58))
* add dead/duplicate key detector ([5becae3](https://github.com/cds-snc/ai-answers/commit/5becae3f25c9697fe293d661f09933f689838a4b))
* better translation for page name ([15d2847](https://github.com/cds-snc/ai-answers/commit/15d2847ccee76af1e5e82eb49468df6f023f593b))
* cleanup ([15edeab](https://github.com/cds-snc/ai-answers/commit/15edeabbbb566f33f2574f48d27e0a4381dc77c6))
* cleanup paths ([32aecb6](https://github.com/cds-snc/ai-answers/commit/32aecb6689c220b29f216d13b58c3d6f2e3d611d))
* datepicker support ([aebf383](https://github.com/cds-snc/ai-answers/commit/aebf383ffa820bf2bd38885cfbbd6293358a1639))
* dead locales ([61c5bcc](https://github.com/cds-snc/ai-answers/commit/61c5bcc46fdb3c0fc7c58053a35529f19776f6e2))
* dead locales ([cd882b2](https://github.com/cds-snc/ai-answers/commit/cd882b213001c5cbac5f86446ccee74d67d515cd))
* fix capitalization ([28a6db7](https://github.com/cds-snc/ai-answers/commit/28a6db7ba28dca398c0159cfed1e7a14e63315e7))
* fix en defaulting in admin ([911afcd](https://github.com/cds-snc/ai-answers/commit/911afcd56324d99a71323dddf2cbfa378ed3397f))
* fix EN tooltips lingering ([aeb576f](https://github.com/cds-snc/ai-answers/commit/aeb576f8a45effa983e24dc9c3cf99e28e36eeb2))
* locales updated ([c760772](https://github.com/cds-snc/ai-answers/commit/c76077214794454fc9f119343f7d3f57b9ab7f43))
* no beta banner on 404 ([958e82a](https://github.com/cds-snc/ai-answers/commit/958e82ae5e67ffdad3cd9479a7fed1847ae1909c))
* qa ([2034fc2](https://github.com/cds-snc/ai-answers/commit/2034fc28a8363ae539a66cc4a2b8aa436e1f0783))
* qa ([273474c](https://github.com/cds-snc/ai-answers/commit/273474cda0b825174c1d29170973193d95bc0c75))
* rmv dead locales for about page ([6a72bd8](https://github.com/cds-snc/ai-answers/commit/6a72bd8a8ee79d44f6844daae30647a513f43575))
* route slugs, locales review ([d04edee](https://github.com/cds-snc/ai-answers/commit/d04edee4f86e19afb5f3a40b42e43bcc7a58149c))
* route slugs, locales, better language handling, 404 in both lags ([9610918](https://github.com/cds-snc/ai-answers/commit/9610918ef4f67686b172558d7a9c8fffe0f1d0d9))
* sentence case ([2d179c0](https://github.com/cds-snc/ai-answers/commit/2d179c0b07b876bc52b3db6d327cb75f6ad7b6e3))
* sentence case ([077c9b5](https://github.com/cds-snc/ai-answers/commit/077c9b5a370cbe794e1d98f68cad3b3bbe95f10a))
* sentence case corrections ([fca8645](https://github.com/cds-snc/ai-answers/commit/fca8645accaad330250e9705b2e5d43d04b8b61b))
* trailing comma ([419ed3e](https://github.com/cds-snc/ai-answers/commit/419ed3efb672813bb62f95733240033416021d22))
* update claude md ([4b87ec2](https://github.com/cds-snc/ai-answers/commit/4b87ec2808940c615b097a90930bdae9875e6842))

## [1.112.1](https://github.com/cds-snc/ai-answers/compare/v1.112.0...v1.112.1) (2026-03-16)


### Miscellaneous Chores

* **deps-dev:** bump yauzl from 3.2.0 to 3.2.1 ([e0d3fe5](https://github.com/cds-snc/ai-answers/commit/e0d3fe5ea79230a632bfa5a7f5b9430be894687f))
* **deps:** bump flatted from 3.3.3 to 3.4.1 ([5be7634](https://github.com/cds-snc/ai-answers/commit/5be7634f36ba4ab584b23240d4ca77807bcf1ca6))
* **deps:** bump undici from 7.18.2 to 7.24.3 ([520f75c](https://github.com/cds-snc/ai-answers/commit/520f75cdeb4af35982d631e089645b601d991798))

## [1.112.0](https://github.com/cds-snc/ai-answers/compare/v1.111.0...v1.112.0) (2026-03-15)


### Features

* adjust  focus management if leaves chat-container ([433c1a3](https://github.com/cds-snc/ai-answers/commit/433c1a395853a88907da538586518dd8ea5cfd17))
* clean up ([417d34e](https://github.com/cds-snc/ai-answers/commit/417d34ed573f35546759c2c6b6b20ad0b2bb0d22))
* cleanup css ([8ac872f](https://github.com/cds-snc/ai-answers/commit/8ac872f3def7c9f021fd3e4b8777787c98c733b4))
* combine redaction error into single focusable system bubble ([3430455](https://github.com/cds-snc/ai-answers/commit/3430455d354c58f9c7f72ca4e0a592aec7457f6a))
* correction to focus listener ([a34e512](https://github.com/cds-snc/ai-answers/commit/a34e5122e43887788fbb938c1e2a30abcc45694d))
* css cleanup ([c1c5b06](https://github.com/cds-snc/ai-answers/commit/c1c5b069a645b8fcf4647d07a2933215e2569cbc))
* css cleanup ([12dbfcb](https://github.com/cds-snc/ai-answers/commit/12dbfcb016ad8742069e122ff6723d5218b39790))
* css cleanup for scope ([e93e52d](https://github.com/cds-snc/ai-answers/commit/e93e52d681e2016b6156aa678b53c5c4149a762e))
* css tweaks, sr-only ([cefe0f2](https://github.com/cds-snc/ai-answers/commit/cefe0f27307ad14fc59e454f220304d8a5cbe994))
* finessing text ([3e3317b](https://github.com/cds-snc/ai-answers/commit/3e3317b6aeff7350c18cb05ddeb11d6927348142))
* flag only for real elements ([c5d1ec4](https://github.com/cds-snc/ai-answers/commit/c5d1ec4e923c543002e7868c892925280f7b0461))
* focus based reading ([1605e63](https://github.com/cds-snc/ai-answers/commit/1605e637c1964aa91d0aba0a6f896c1f68d092a2))
* improve messaging ([0eba48d](https://github.com/cds-snc/ai-answers/commit/0eba48de55d83018311a60584cd5d16abd02be61))
* make visible ([8568650](https://github.com/cds-snc/ai-answers/commit/85686505f4cd64e4cc9bf6f684ed0a95ca781345))
* refinement ([79ee266](https://github.com/cds-snc/ai-answers/commit/79ee266d8c49017ac00482e5d7a1e0cfd5634d4a))
* spacing for other errors ([0787cb5](https://github.com/cds-snc/ai-answers/commit/0787cb51fab4974a7582a7fdfd7051bfb7daf76b))
* split up XXX and ### for design ([faf34a9](https://github.com/cds-snc/ai-answers/commit/faf34a922bc86fb6a618f79d96722b2aa0c38486))
* structure error messages ([e92380e](https://github.com/cds-snc/ai-answers/commit/e92380eb5d616335abb3d6dd6ac218d9507a27a9))
* style containers ([e110ebc](https://github.com/cds-snc/ai-answers/commit/e110ebc513f5f2db86bb3e526d5bea11a0678ea3))
* style other errors ([6449f7d](https://github.com/cds-snc/ai-answers/commit/6449f7dd8c941676b462c3d5521606efae3ee478))
* style refinement ([bb9360c](https://github.com/cds-snc/ai-answers/commit/bb9360cbf9999bd76e77c85f7887b45b5aa5e8f6))
* timing a bit tighter on late announcements ([18fc83d](https://github.com/cds-snc/ai-answers/commit/18fc83d529472e3e3253f503561724bca3e3f793))


### Bug Fixes

* keep user bubble for ### blocked errors, combine only for XXX privacy ([13a838e](https://github.com/cds-snc/ai-answers/commit/13a838e3097ef2a17fbdfe3b4b7bea8faae45e32))

## [1.111.0](https://github.com/cds-snc/ai-answers/compare/v1.110.0...v1.111.0) (2026-03-13)


### Features

* CSS for programmatic focus elements ([d740139](https://github.com/cds-snc/ai-answers/commit/d7401397e06981398654ae4857c19313533e1816))
* CSS for programmatic focus elements ([1bb8047](https://github.com/cds-snc/ai-answers/commit/1bb8047498f88e6ef575f5d789ce9ec1f0e9a4e9))
* improve short query search link with query text ([8019136](https://github.com/cds-snc/ai-answers/commit/80191364dcd2bb9cb1320ea3389835c169ac86c9))
* tighten text ([a67db56](https://github.com/cds-snc/ai-answers/commit/a67db56d0962e82074f6a957377e9f02bfa04b41))
* timing of messages ([20c9118](https://github.com/cds-snc/ai-answers/commit/20c911863830c487e88ade997c031cf987a6f83b))

## [1.110.0](https://github.com/cds-snc/ai-answers/compare/v1.109.1...v1.110.0) (2026-03-13)


### Features

* 4 seconds ([e7ce508](https://github.com/cds-snc/ai-answers/commit/e7ce5084217808c070254c560f69399a338bc1a8))
* too soon, gets cut off ([1a93676](https://github.com/cds-snc/ai-answers/commit/1a93676a378d9a54486ff7c77781b1c84f37bc73))
* unused locales ([006cc9c](https://github.com/cds-snc/ai-answers/commit/006cc9cdd1834d71f0553a7f940ab6586944c027))


### Bug Fixes

* improve loading announcements for screen readers and remove dead prop ([57f0c13](https://github.com/cds-snc/ai-answers/commit/57f0c13c5406ade9abfa92e1570e77a4611711b3))
* prompt issues ([e71d267](https://github.com/cds-snc/ai-answers/commit/e71d267b8c4397bf32b61475d96472d2635b4e83))
* remove innovation from dept list ([cf7bb1c](https://github.com/cds-snc/ai-answers/commit/cf7bb1c212b9586682a35473f33947b0c9abb7de))
* search results zero issue ([2c9aea2](https://github.com/cds-snc/ai-answers/commit/2c9aea29f30c9cf36ce4d4d3f601992a45147445))


### Miscellaneous Chores

* **deps:** bump ajv from 6.12.6 to 6.14.0 ([0ebb5c3](https://github.com/cds-snc/ai-answers/commit/0ebb5c35eeb57c84d86188f105a67f72e21deb14))
* **deps:** bump bn.js from 4.12.2 to 4.12.3 ([a038bdb](https://github.com/cds-snc/ai-answers/commit/a038bdb907734f5e5a1b46a22b015c92e12bc6c4))

## [1.109.1](https://github.com/cds-snc/ai-answers/compare/v1.109.0...v1.109.1) (2026-03-12)


### Bug Fixes

* settings were out of sync ([e85d041](https://github.com/cds-snc/ai-answers/commit/e85d041148f7816e82e67ee6f4c717cf2c19b71d))
* settings were out of sync ([5e349e8](https://github.com/cds-snc/ai-answers/commit/5e349e8b28b5773948406d3e18bc0f4cac002957))

## [1.109.0](https://github.com/cds-snc/ai-answers/compare/v1.108.0...v1.109.0) (2026-03-12)


### Features

* 8 seconds ([f212b82](https://github.com/cds-snc/ai-answers/commit/f212b82e03d6dabcf0f83b2987e0e576b976e497))
* add back in loading announcement for SR ([ee03e47](https://github.com/cds-snc/ai-answers/commit/ee03e47ccd78b8637cf1218174bcb20ed41051f4))
* add label for relevant info called out ([9656d79](https://github.com/cds-snc/ai-answers/commit/9656d79642f15c5d5ec6327e47f5f875e92a12f4))
* back to div ([6ee41f9](https://github.com/cds-snc/ai-answers/commit/6ee41f9ca7f4cb01c399c5746eae6a31b3c3e260))
* better handling for character count SR ([4b74732](https://github.com/cds-snc/ai-answers/commit/4b7473263470503f841e2b698f0a20f40822c792))
* change to assertive to prevent textarea label re-reading ([c781dbb](https://github.com/cds-snc/ai-answers/commit/c781dbbc85475c90f05624b8af24652d40a61931))
* clear form group chatter ([be4ff3d](https://github.com/cds-snc/ai-answers/commit/be4ff3deabaa81204510963ecd1dbb4b05735948))
* conflicts ([f20c72e](https://github.com/cds-snc/ai-answers/commit/f20c72ebff5574fb00e029cdd9b764588304115a))
* corrections, sr alert improvements ([44eea2c](https://github.com/cds-snc/ai-answers/commit/44eea2cd8f90ff9fbe9a81db7fe53549077f083d))
* corrections, sr alert improvements ([4f343ea](https://github.com/cds-snc/ai-answers/commit/4f343eac3f806b413260fc312631c7c92f8445f9))
* fix blur area? ([22448c9](https://github.com/cds-snc/ai-answers/commit/22448c91ef7dc26746d9b1dde5d11fa748457cac))
* not working as assertive ([b1f245d](https://github.com/cds-snc/ai-answers/commit/b1f245de77e8213c69ea8e788ce52e6fe70b3713))
* persistent error in text area if too many characters ([9bbc984](https://github.com/cds-snc/ai-answers/commit/9bbc98472642731578cf3f62b363d3e503495f5a))
* polite isn't enough, can't hear it while typing ([07ddc0b](https://github.com/cds-snc/ai-answers/commit/07ddc0b384cc7a10e6ddc69c83b3e49273fa4d9f))
* reset char count on submit ([e6bb31e](https://github.com/cds-snc/ai-answers/commit/e6bb31ee23b6c03b2c24edbf0d18671df0f07c6a))
* revert blur, will handle differently ([dd40a60](https://github.com/cds-snc/ai-answers/commit/dd40a60e73978961eae36e886f9aa5af07681365))
* rmv blur ([1de385f](https://github.com/cds-snc/ai-answers/commit/1de385fd928f9ab47346917f7e71a18359cae226))
* rmv label ([6f73763](https://github.com/cds-snc/ai-answers/commit/6f73763ef832b2b12bd32ccf36d1773f7456b0eb))
* test ([61f3041](https://github.com/cds-snc/ai-answers/commit/61f3041b7d0aeaa714cb15d8f3bc8a899d4ba4ce))
* test ([fe539f5](https://github.com/cds-snc/ai-answers/commit/fe539f54a74f6ce838629d40215c7351d99d0b07))
* try different way ([aca1390](https://github.com/cds-snc/ai-answers/commit/aca139014ca2e93a8a3d5fffd0862fd4b0436b84))
* try role region ([0481e35](https://github.com/cds-snc/ai-answers/commit/0481e35b868a7b434bf0880140033b2421039d9a))

## [1.108.0](https://github.com/cds-snc/ai-answers/compare/v1.107.2...v1.108.0) (2026-03-11)


### Features

* add download status message ([3795781](https://github.com/cds-snc/ai-answers/commit/3795781432087b92a99c8924e94fed36b81d67ab))
* add download status message ([d2f95ac](https://github.com/cds-snc/ai-answers/commit/d2f95ac49134ba0eb8a0d1e1c4468cb43ad02289))
* add open data search tool plan ([4be6554](https://github.com/cds-snc/ai-answers/commit/4be65545f9012d92d23000cf26c0883579c3edab))


### Bug Fixes

* address follow-on issue debug ([cc2c153](https://github.com/cds-snc/ai-answers/commit/cc2c1531fd41aa082b0a652f46d0f115bf49e238))
* remove debug calls ([4dfb5f3](https://github.com/cds-snc/ai-answers/commit/4dfb5f36033ff62c7b0c3f8cd7e388e31ed8a10b))

## [1.107.2](https://github.com/cds-snc/ai-answers/compare/v1.107.1...v1.107.2) (2026-03-08)


### Bug Fixes

* finetuning of answer sentences ([7467374](https://github.com/cds-snc/ai-answers/commit/74673746effa2fa5e53d86460303b1e7053e79d0))
* finetuning of answer sentences ([dd5531c](https://github.com/cds-snc/ai-answers/commit/dd5531c9913faabffc452953933ed8bb30cc9ac1))

## [1.107.1](https://github.com/cds-snc/ai-answers/compare/v1.107.0...v1.107.1) (2026-03-07)


### Bug Fixes

* final clean-up dates scenarios ([f72aaa0](https://github.com/cds-snc/ai-answers/commit/f72aaa08761615a00406265e33a76f74dc73bf34))
* hallucinated urls provincial birth cert ([7f06f73](https://github.com/cds-snc/ai-answers/commit/7f06f7309ca77216b0650874ad6dd38a32180a32))
* hallucinated urls provincial birth cert - tested batches until all clear ([bc208d0](https://github.com/cds-snc/ai-answers/commit/bc208d06a7f062e9ec4c0170aae4f2ee11920b6b))

## [1.107.0](https://github.com/cds-snc/ai-answers/compare/v1.106.3...v1.107.0) (2026-03-05)


### Features

* extend hackerone pilot till march 29th ([e7c32e9](https://github.com/cds-snc/ai-answers/commit/e7c32e9bf399498dc2906c40831b8e49032dc1da))
* extend hackerone pilot till march 29th ([9e8482d](https://github.com/cds-snc/ai-answers/commit/9e8482d4dcb300a2e1ac3503290d8e1dbc1194ea))


### Bug Fixes

* add role to search agent ([838b4a9](https://github.com/cds-snc/ai-answers/commit/838b4a9da1a49e4bc25c8e2c1cbf8e8861d549e8))
* advise re multiple questions at once ([f12d8bf](https://github.com/cds-snc/ai-answers/commit/f12d8bf43d297fda74bf58c90803c29e0302cd76))
* context errors ([f610c11](https://github.com/cds-snc/ai-answers/commit/f610c11cde9d5eb107c6b7985d385854972846b2))
* context failures ([94f4621](https://github.com/cds-snc/ai-answers/commit/94f462128ca89fd2959fc8978ec4020924d4406d))
* regenerate system prompt doc ([754a9b7](https://github.com/cds-snc/ai-answers/commit/754a9b738aca739db8aa2dd9f08e2ec3c0def113))
* review for reasoning ([727e74f](https://github.com/cds-snc/ai-answers/commit/727e74f5dcf44b11ec3b33da95a760f54a711714))
* search query and IRCC issues for reasoning model ([6b57e65](https://github.com/cds-snc/ai-answers/commit/6b57e65b5fe234c63af8fe03117435e5877e99ed))

## [1.106.3](https://github.com/cds-snc/ai-answers/compare/v1.106.2...v1.106.3) (2026-03-03)


### Bug Fixes

* authenticate endpoints ([d645545](https://github.com/cds-snc/ai-answers/commit/d6455454e1b6ffdbcf9f3bee1fc9192f0b25becd))
* authenticate endpoints ([725c593](https://github.com/cds-snc/ai-answers/commit/725c593d8087e2e15dc6c02c69f18446f5c3f32e))
* endpoints should be admin protected. ([28f4b46](https://github.com/cds-snc/ai-answers/commit/28f4b469ccbaef710158d9aa43851227d9346588))
* log reasoning to console ([bef688b](https://github.com/cds-snc/ai-answers/commit/bef688b5f0a5acea519216ba6b17c34f4f4e1555))
* log when sent instead ([fce0227](https://github.com/cds-snc/ai-answers/commit/fce02279de314c3db1c3893f23657271de4b6c68))
* pre-existing bug in reasoning model ([fb9abe8](https://github.com/cds-snc/ai-answers/commit/fb9abe8da5fb758658217a7cb7bda4fed4140e5d))
* prevent-question-on-final-turn ([8950114](https://github.com/cds-snc/ai-answers/commit/895011434a93507e44afdafaf29e66b48f7744f4))
* remove the temporary logging ([3b2f946](https://github.com/cds-snc/ai-answers/commit/3b2f9468660909084adf0f93f6aec5399cfc4658))
* update SBOM version ([e3f5ae7](https://github.com/cds-snc/ai-answers/commit/e3f5ae74e7077b682e945683a27525489e046992))
* update SBOM version ([20b4205](https://github.com/cds-snc/ai-answers/commit/20b420531033263e4917b6b4b6f7f0cc4bedc8c0))

## [1.106.2](https://github.com/cds-snc/ai-answers/compare/v1.106.1...v1.106.2) (2026-02-28)


### Bug Fixes

* Triggering release ([94b456e](https://github.com/cds-snc/ai-answers/commit/94b456e0e818142c909bbe75ffb3f017294470cb))

## [1.106.1](https://github.com/cds-snc/ai-answers/compare/v1.106.0...v1.106.1) (2026-02-27)


### Bug Fixes

* Remove extra new line character to prompt release PR ([6f8dfd4](https://github.com/cds-snc/ai-answers/commit/6f8dfd48ad95fa78f8800111cfabb576d3da8aa8))

## [1.106.0](https://github.com/cds-snc/ai-answers/compare/v1.105.2...v1.106.0) (2026-02-27)


### Features

* harmful instructions ([d50b1b2](https://github.com/cds-snc/ai-answers/commit/d50b1b2ef5c28dc6317645e84447ed213e9f80ff))
* harmful instructions ([f994ddd](https://github.com/cds-snc/ai-answers/commit/f994ddd6f173a3a6dbda38f2628fcd17a53c1b3a))
* style harmful ([e3806ee](https://github.com/cds-snc/ai-answers/commit/e3806ee837e94d4864b88c75538fa81ffd7c982d))
* styles ([b4bb8ee](https://github.com/cds-snc/ai-answers/commit/b4bb8ee43f5d321578b8d877250bb9010a87a527))


### Bug Fixes

* ircc program section was out of date ([026c82b](https://github.com/cds-snc/ai-answers/commit/026c82bf1c1edfdf0dcc8660da631effef31b1dd))
* metrics showing zeroes ([084ca32](https://github.com/cds-snc/ai-answers/commit/084ca322a8fc6b576fe4065449d7615fd3694d8c))
* metrics showing zeroes for EN and FR columns ([31e2963](https://github.com/cds-snc/ai-answers/commit/31e296350f4df6d8fa5fe6ccb231396d6c565a81))
* mitigate security vulneerability ([b4f2300](https://github.com/cds-snc/ai-answers/commit/b4f23006592def7c8514eb186f27b6b54f07c59b))
* remove access to generate context ([549ce16](https://github.com/cds-snc/ai-answers/commit/549ce1621b903ce52f411d2f2ab4d54de69e1392))
* remove dead lookup ([9e1c2d7](https://github.com/cds-snc/ai-answers/commit/9e1c2d730ca314f74113d2943d20a805b986f1c4))
* remove unused file ([285ea0a](https://github.com/cds-snc/ai-answers/commit/285ea0a85cc89951048bae486459935e8b68de83))
* replace 'tool' with 'self-service page' ([98d8396](https://github.com/cds-snc/ai-answers/commit/98d8396c76c067ccc7360828cf10f2e368f8de64))
* revise for download-first ([9934611](https://github.com/cds-snc/ai-answers/commit/993461102308955d45280392739ca773c6484792))
* still not redirecting to tool for ircc ([b3c0ada](https://github.com/cds-snc/ai-answers/commit/b3c0ada3f365ff3033f5ff2301c8b38149dcfda2))
* tiny format ([4f23331](https://github.com/cds-snc/ai-answers/commit/4f233319e6aefd85a89e83204b19bdd3e0b9636b))

## [1.105.2](https://github.com/cds-snc/ai-answers/compare/v1.105.1...v1.105.2) (2026-02-25)


### Bug Fixes

* filterPanel.js wasn't passed lang argument ([9b753cb](https://github.com/cds-snc/ai-answers/commit/9b753cb2a2c4dd60a4b187783345ab45007e089a))
* had missed the french - added list ([2c67d93](https://github.com/cds-snc/ai-answers/commit/2c67d936458c95b0341f48c5edf19bf9e461842f))
* remove test wildcard ([b18f94d](https://github.com/cds-snc/ai-answers/commit/b18f94d02075ff42fd9bdfea57e8ed80666556eb))
* system card clarifcation ([a4363dd](https://github.com/cds-snc/ai-answers/commit/a4363ddc96d442cd9091740ad9da74ddde6f5def))
* translation of outageComponent and evalpage ([1582991](https://github.com/cds-snc/ai-answers/commit/1582991434ce6a42e066ba1f122f18e4fce31cd0))
* was missing design.canada.ca ([21fa8af](https://github.com/cds-snc/ai-answers/commit/21fa8afd8790fe5413d5452ab5d5611ff6290806))
* was missing design.canada.ca ([64a39f9](https://github.com/cds-snc/ai-answers/commit/64a39f91fd4a635bfcb8d640795f7486400e67fe))

## [1.105.1](https://github.com/cds-snc/ai-answers/compare/v1.105.0...v1.105.1) (2026-02-24)


### Bug Fixes

* remove raw userMessage from logGraphEvent and RedactionService t… ([4bbc27e](https://github.com/cds-snc/ai-answers/commit/4bbc27ed13a915aa0b9f6204a9815b0f2cecac75))
* remove raw userMessage from logGraphEvent and RedactionService to prevent PII leakage ([e747fec](https://github.com/cds-snc/ai-answers/commit/e747fecb35eb609db0e08e3ee3e60fe165d5f5e6))

## [1.105.0](https://github.com/cds-snc/ai-answers/compare/v1.104.4...v1.105.0) (2026-02-23)


### Features

* fix tab state ([2549829](https://github.com/cds-snc/ai-answers/commit/2549829f4cebef7a9760d127ec69d294e0b0aa75))
* rmv tabindex ([28c6274](https://github.com/cds-snc/ai-answers/commit/28c6274758c1c9830b87d1b0c16c8ccebb2b1fb2))


### Bug Fixes

* change citation heading to programmatic ([87922b2](https://github.com/cds-snc/ai-answers/commit/87922b2c7ff8be0035ffb3bda25b16d0b2b29c6f))

## [1.104.4](https://github.com/cds-snc/ai-answers/compare/v1.104.3...v1.104.4) (2026-02-22)


### Bug Fixes

* add tests ([1fd7eec](https://github.com/cds-snc/ai-answers/commit/1fd7eec64af6f649c1437382e600cd0fd931fd78))
* isAvailable no longer hardcoded to true ([7cd83fe](https://github.com/cds-snc/ai-answers/commit/7cd83fed8a377bb1822906d16ab6d1b59fd62b96))
* remove stale comments replace ([c6e8859](https://github.com/cds-snc/ai-answers/commit/c6e88591eae11706743d1c11acb99e5571ce24d5))
* update claude.md ([5c76392](https://github.com/cds-snc/ai-answers/commit/5c763929c4be01fb4827affd6d6443f86f1018f5))

## [1.104.3](https://github.com/cds-snc/ai-answers/compare/v1.104.2...v1.104.3) (2026-02-20)


### Bug Fixes

* ised contact form ([f1e21e9](https://github.com/cds-snc/ai-answers/commit/f1e21e99cae05c7399bad952bbe2646b53c9dae6))

## [1.104.2](https://github.com/cds-snc/ai-answers/compare/v1.104.1...v1.104.2) (2026-02-19)


### Bug Fixes

* add download column to eval dashboard ([6ed0fbf](https://github.com/cds-snc/ai-answers/commit/6ed0fbf2e6ebac184c65af4396da8012d3d97d2d))
* add download column to eval dashboard ([3dd0f46](https://github.com/cds-snc/ai-answers/commit/3dd0f4681a714785bffe8b5886ebe252dc9d07f4))
* add download to chat view ([7a10715](https://github.com/cds-snc/ai-answers/commit/7a1071515c72b1e5bfebf1588e078d2e8bbeb091))
* add for auto-eval ([a199052](https://github.com/cds-snc/ai-answers/commit/a199052c98bf2bccf978c1835f121024b481a010))
* add new filter option and filter on question ([d1b7f8c](https://github.com/cds-snc/ai-answers/commit/d1b7f8c0d49b306978d50ed386db5af2c0405913))
* add public feedback column ([08ff643](https://github.com/cds-snc/ai-answers/commit/08ff643994265061cf5b4d75376cabdd166ff4b0))
* add status to expando titles ([3358b5c](https://github.com/cds-snc/ai-answers/commit/3358b5cb4dbc2b7d74ec7745aff576281ab6c8ea))
* autoeval checkbox only if score present ([4f19e1c](https://github.com/cds-snc/ai-answers/commit/4f19e1c2746b06896284ae112e556e4e17a054e0))
* bug with stale filter columns ([d5d95f2](https://github.com/cds-snc/ai-answers/commit/d5d95f2405050540dde85a35e8745db56b4c6268))
* creator email ([1d1231a](https://github.com/cds-snc/ai-answers/commit/1d1231a294be18f5428661d534b9588e3db8c003))
* more visible checkbox for downloads ([24489ef](https://github.com/cds-snc/ai-answers/commit/24489ef918d41cf01aa1b90b101977e9a57777f8))
* move download up earlier in table ([40e5bac](https://github.com/cds-snc/ai-answers/commit/40e5bace25ec6a1102ff42e8b507d129801a6bb1))
* update claude.md with learning ([b1d58d6](https://github.com/cds-snc/ai-answers/commit/b1d58d6132436b44cb51d85af2a1e55bdf9618a1))
* user type Public referred ([e915222](https://github.com/cds-snc/ai-answers/commit/e915222c9a486e180763bf040a1db26de1e0c460))

## [1.104.1](https://github.com/cds-snc/ai-answers/compare/v1.104.0...v1.104.1) (2026-02-17)


### Bug Fixes

* more finetuning ([74e0624](https://github.com/cds-snc/ai-answers/commit/74e0624f1b09e3d78fcee5000d38396bacba2973))
* system card updates ([8696a2d](https://github.com/cds-snc/ai-answers/commit/8696a2d9655a5642903adaea3e1ac07ef377f10d))

## [1.104.0](https://github.com/cds-snc/ai-answers/compare/v1.103.0...v1.104.0) (2026-02-17)


### Features

* remove confidenceRating from the application no longer used ([243e2f6](https://github.com/cds-snc/ai-answers/commit/243e2f6652134f49a930f4722b1c35c91e7e3363))
* remove confidenceRating from the application no longer used ([ffda351](https://github.com/cds-snc/ai-answers/commit/ffda351bd3137bf9421b9047c90e7c1262eb411a))


### Bug Fixes

* add nbsp ([a629c89](https://github.com/cds-snc/ai-answers/commit/a629c89b6f62996415e434305a86ac038878d4ba))
* add space before colon in fr ([aa91c9e](https://github.com/cds-snc/ai-answers/commit/aa91c9e784951c9a14867c3fdab0e72d534e023e))
* add useEffect ([18a1607](https://github.com/cds-snc/ai-answers/commit/18a16072338a6286f94df50602af166a933be034))
* prevent English from showing up on FR page ([4a36f9c](https://github.com/cds-snc/ai-answers/commit/4a36f9cf740eb5128968229a32e786ad09a6c4b9))
* prevent English from showing up on FR page ([ed39d37](https://github.com/cds-snc/ai-answers/commit/ed39d377f63f8eb901dc91bbf26302b117c66cd2))
* searchQuery in default view and tools for log export ([7d95a8e](https://github.com/cds-snc/ai-answers/commit/7d95a8e31897b99428d99714c84422dc4ec7e596))

## [1.103.0](https://github.com/cds-snc/ai-answers/compare/v1.102.0...v1.103.0) (2026-02-16)


### Features

* GPT5 for both context and answer generation ([34e551b](https://github.com/cds-snc/ai-answers/commit/34e551bc5b63a265251a09a259a85715b277e257))
* introduce AgentFactory for centralized creation of AI agents with integrated tools and callbacks. ([dea4745](https://github.com/cds-snc/ai-answers/commit/dea47458feb1a4c7ce1d8b256e062c713773b87b))

## [1.102.0](https://github.com/cds-snc/ai-answers/compare/v1.101.0...v1.102.0) (2026-02-16)


### Features

* Refactor E2E tests and server configuration ([a2ef7d0](https://github.com/cds-snc/ai-answers/commit/a2ef7d0bb242ab699cb8baf7aeb24d00cfb21c52))
* Refactor E2E tests and server configuration ([d342977](https://github.com/cds-snc/ai-answers/commit/d342977dbf3c29ba0bbb5c3775578436e8b4ad9b))


### Bug Fixes

* add auto eval - update eval dashboard ([ed52018](https://github.com/cds-snc/ai-answers/commit/ed520183cebbdc549f7070f590805551187d90f5))
* broken searchQuery in download logs ([7aad20c](https://github.com/cds-snc/ai-answers/commit/7aad20cd037769d0399f2e512514fb80d9c22aaa))
* bug in chat dashboard ([0d444e5](https://github.com/cds-snc/ai-answers/commit/0d444e5da9ea0e600d0edaa1fd0e43e710fa6adc))
* change order so evaluations is second ([d8cb85f](https://github.com/cds-snc/ai-answers/commit/d8cb85f8f38c4d973fe657db8c21cf8c26a317b1))
* eval values weren't showing up ([ecedc4e](https://github.com/cds-snc/ai-answers/commit/ecedc4efc41fd9965e6469b028a5aed0f1573054))
* Express 5 compatibility for catch-all route ([4543154](https://github.com/cds-snc/ai-answers/commit/4543154f258a4f1ae71f2b1fa368f6089a4ed8b4))
* Express 5 compatibility for catch-all route and update lockfiles ([bc73ed7](https://github.com/cds-snc/ai-answers/commit/bc73ed7d84c90476b0dec9c927c6e0ea9a4a9f96))
* force context regeneration in graph flows and disable context reuse ([8b946be](https://github.com/cds-snc/ai-answers/commit/8b946beabde5a4eb4eb1480f5ed7e0356a8603db))
* get the eval values ([1706db9](https://github.com/cds-snc/ai-answers/commit/1706db9764e3279f3e7f9286016d573e5460a174))
* **integrity:** consider signatures embedded in system/error turns when verifying signed prefix ([1b1ce24](https://github.com/cds-snc/ai-answers/commit/1b1ce241a4729470f55b5539b5e2f3c2936ff7fd))
* remove cols from auto eval dashboard ([15f6e3f](https://github.com/cds-snc/ai-answers/commit/15f6e3fa430f2b026ca6df6442b434968d05e51f))
* **tests:** update verification for AI answer visibility in short query tests ([f84a6f0](https://github.com/cds-snc/ai-answers/commit/f84a6f06f1669d67197049c25ddc154184b94baf))


### Miscellaneous Chores

* **deps:** bump jsonpath from 1.1.1 to 1.2.1 ([32122d2](https://github.com/cds-snc/ai-answers/commit/32122d2f2258dd39267eea08cc1f13c14ac06580))
* **deps:** bump jsonpath from 1.1.1 to 1.2.1 ([9e67695](https://github.com/cds-snc/ai-answers/commit/9e67695cb82da268ad077cc48734ab464ace8c6d))
* **deps:** bump qs from 6.14.1 to 6.14.2 ([e279491](https://github.com/cds-snc/ai-answers/commit/e279491e82a19498150cb959c1691c89ae97197f))
* **deps:** bump qs from 6.14.1 to 6.14.2 ([201cd28](https://github.com/cds-snc/ai-answers/commit/201cd289a81670235ca771c5a442f160ffd2420e))
* **tests:** add DEBUG_CONV_INTEGRITY logging to ConversationIntegrityService for e2e debugging ([8a89f6e](https://github.com/cds-snc/ai-answers/commit/8a89f6e655a29b8091518c1c8a06c5f822048399))


### Code Refactoring

* **tests:** enhance context verification in InteractionPersistenceService tests and remove legacy FeedbackComponent test ([f1f26a9](https://github.com/cds-snc/ai-answers/commit/f1f26a9a7c1273d57e9718a733d679135c674f73))
* **tests:** replace withBotProtection with botFingerprintPresence in session logic tests ([106b957](https://github.com/cds-snc/ai-answers/commit/106b9571556fc01ee35e02931f3b42e235690fee))

## [1.101.0](https://github.com/cds-snc/ai-answers/compare/v1.100.2...v1.101.0) (2026-02-13)


### Features

* enhance chat dashboard with interaction count, question column, noEval filter ([991e01a](https://github.com/cds-snc/ai-answers/commit/991e01ad583f12d598f255ecb134ceec1d8d9b73))
* enhance chat dashboard with interaction count, question column,… ([46acded](https://github.com/cds-snc/ai-answers/commit/46acded5e7d78384b940ba0bdf59f6b34d262e30))


### Bug Fixes

* code review fixes ([a232a24](https://github.com/cds-snc/ai-answers/commit/a232a24d6f96365f6a53dce54a11315e4eaf04ca))
* update dockerfile to support new lamda version. ([f5191e4](https://github.com/cds-snc/ai-answers/commit/f5191e4c5daaa984d74da7a9dc102df4dd481c81))
* update RDS global bundle path and `NODE_EXTRA_CA_CERTS` environment variable in Dockerfile. ([639e8a2](https://github.com/cds-snc/ai-answers/commit/639e8a2ffa2d0b2b6fd880544ffba7c90c6c2cf5))

## [1.100.2](https://github.com/cds-snc/ai-answers/compare/v1.100.1...v1.100.2) (2026-02-12)


### Bug Fixes

* add to ceo ([4d1eaae](https://github.com/cds-snc/ai-answers/commit/4d1eaaeda4d761908faadb22098048ea85b56bc8))
* adds and moves ([086d845](https://github.com/cds-snc/ai-answers/commit/086d845f7b85acd729c05d37dc7559dc7f3e3ea2))
* cra updates, cds vs ceo ([70a1e5e](https://github.com/cds-snc/ai-answers/commit/70a1e5e92a7064795ce8079d0b0e520b85599a47))
* tighten up language brevity advice ([96a3227](https://github.com/cds-snc/ai-answers/commit/96a32272496e3d72725cd2db121ced242edee517))
* weather too stern ([f4cf626](https://github.com/cds-snc/ai-answers/commit/f4cf626a15118f6b8dce8e1b93045135f80af642))

## [1.100.1](https://github.com/cds-snc/ai-answers/compare/v1.100.0...v1.100.1) (2026-02-11)


### Bug Fixes

* scenario issues ([83d2d4f](https://github.com/cds-snc/ai-answers/commit/83d2d4f5bcec0b4a30745e3f279ef54dbffafa42))

## [1.100.0](https://github.com/cds-snc/ai-answers/compare/v1.99.0...v1.100.0) (2026-02-11)


### Features

* e2e test for endpoint ([a3c0857](https://github.com/cds-snc/ai-answers/commit/a3c0857eb1a4d505db0360cb6c25aae1364a451b))
* e2e test for endpoint ([8a8a8c7](https://github.com/cds-snc/ai-answers/commit/8a8a8c7cc758eaad7660d5f6a7b225c5b3b51e5b))


### Bug Fixes

* add the registration for availibility ([d9a52d2](https://github.com/cds-snc/ai-answers/commit/d9a52d2b19cbe6fbddff627f35362fd0ef4303f8))
* chat-session-availability typo and public access ([c667f62](https://github.com/cds-snc/ai-answers/commit/c667f62fa97c698fd59a2de2c4a92d651b525a6c))
* resolve graph short circuit issue for GPT-5.1 and handle embedding errors gracefully ([e1059f9](https://github.com/cds-snc/ai-answers/commit/e1059f9fce317b0a02efbacd4264dd0e42d547da))
* Workflows for gpt5 and gpt5chat ([5c25b3d](https://github.com/cds-snc/ai-answers/commit/5c25b3d38a2c05b9ba782ba0021ae4e8aab1956e))


### Miscellaneous Chores

* **deps:** bump axios from 1.13.2 to 1.13.5 ([02b85b9](https://github.com/cds-snc/ai-answers/commit/02b85b9b16ecb0b84a67de24d47d66ef2f4bccfe))

## [1.99.0](https://github.com/cds-snc/ai-answers/compare/v1.98.0...v1.99.0) (2026-02-11)


### Features

* implement redis session store and robustness improvements ([75c377b](https://github.com/cds-snc/ai-answers/commit/75c377b3f7585835b4026cfef120b882f5f13481))
* turn off alert/notice ([f13100c](https://github.com/cds-snc/ai-answers/commit/f13100cffd0b6fc42772b89768c7d844bcbfe19a))

## [1.98.0](https://github.com/cds-snc/ai-answers/compare/v1.97.1...v1.98.0) (2026-02-11)


### Features

* Output the construted system prompt to console and logs ([b7b8d49](https://github.com/cds-snc/ai-answers/commit/b7b8d494612dadbdd94fdac631a747dc529bfd09))


### Bug Fixes

* add why update docs ([fb3eade](https://github.com/cds-snc/ai-answers/commit/fb3eade17e0482f3753ae6724a4df5f9c38823d5))
* add why update docs ([dc1f4b7](https://github.com/cds-snc/ai-answers/commit/dc1f4b7fbbd4b402fdaf83bad2b2604dd881f292))
* another try ([3c3b470](https://github.com/cds-snc/ai-answers/commit/3c3b470e910aafdec07ce8994dbcb693d2277366))
* clean up download triggers in scenarios ([680a1db](https://github.com/cds-snc/ai-answers/commit/680a1dba0af9c9ee5f511c0cbe0776e784dfffc2))
* harden further ([df221a5](https://github.com/cds-snc/ai-answers/commit/df221a5264684a17aee181ac44fd264cc7959947))
* remove clarifying ([beaa9ae](https://github.com/cds-snc/ai-answers/commit/beaa9aebe562929e04817e6cb1d54664208bebc9))
* remove escape hatch ([236c451](https://github.com/cds-snc/ai-answers/commit/236c45116d2e703dda6c0de2bbbce0721702febd))
* signal priority ([20dfbe4](https://github.com/cds-snc/ai-answers/commit/20dfbe41df6a146a76708918fdf13f76003cc849))
* skip adds ([5627c5c](https://github.com/cds-snc/ai-answers/commit/5627c5c9022e6bbbc2a0691062c669bd506c86a3))
* tbs scenario per annie ([0adeee9](https://github.com/cds-snc/ai-answers/commit/0adeee962ed1be8d858e135050350e370868cf49))
* tbs scenario per annie ([2b24bee](https://github.com/cds-snc/ai-answers/commit/2b24beee40f25f75caed86a6ff9d583a53649448))
* test-flip-download ([e03d6f0](https://github.com/cds-snc/ai-answers/commit/e03d6f073e5f1be4f120e8c8329ec26b6d2ea247))
* try again ([d450b3e](https://github.com/cds-snc/ai-answers/commit/d450b3e9a4df26cf2c76a1217aa31476e728d1d4))
* upgrade priority of download flag ([cf56829](https://github.com/cds-snc/ai-answers/commit/cf568298cf4cccb66bf218d3465459c2c96fd915))
* url typo ([7e02b77](https://github.com/cds-snc/ai-answers/commit/7e02b77d8c2cd0ead8f783306ee1e31585b7bbf1))

## [1.97.1](https://github.com/cds-snc/ai-answers/compare/v1.97.0...v1.97.1) (2026-02-09)


### Bug Fixes

* bring back deleted endpoint ([842032b](https://github.com/cds-snc/ai-answers/commit/842032b3daa2f5fba13d2df43a908029857ee83c))
* bring back deleted endpoint ([35be21d](https://github.com/cds-snc/ai-answers/commit/35be21d7d8cc874ab69b3e2f4399c559f770ae3d))

## [1.97.0](https://github.com/cds-snc/ai-answers/compare/v1.96.0...v1.97.0) (2026-02-09)


### Features

* add `unstorage`-based flexible storage service for chat logs and E2E tests for chat log viewer. ([fda4f7e](https://github.com/cds-snc/ai-answers/commit/fda4f7e84e38f64a759c9cb87b77239f6a4d73de))
* add server logging service with database persistence and unit tests ([908cf5d](https://github.com/cds-snc/ai-answers/commit/908cf5dc0f8afa73d6e252c17478368bfe1d1512))
* Chat view E2E for S3 changes. ([ffc8cc7](https://github.com/cds-snc/ai-answers/commit/ffc8cc750c30d49f75473e4c6ca5336944b2d63c))
* docs for claude and copilot ([767667a](https://github.com/cds-snc/ai-answers/commit/767667a073104664db77ac0cc4a04855add8ada3))
* implement dynamic storage configuration using unstorage with S3 and filesystem drivers. ([a56a8b4](https://github.com/cds-snc/ai-answers/commit/a56a8b432f50fe496039e5aa4bbc83cac4491954))
* Implement server-side logging service with dedicated log files and tests. ([b18d11b](https://github.com/cds-snc/ai-answers/commit/b18d11bf6a59219c8f1511be9503d9de17c49400))
* include libraries for unstorage ([1500b7c](https://github.com/cds-snc/ai-answers/commit/1500b7cdc97e0fa7973388de2ddc2ed75667a633))
* install driver compatible with our security model ([1c3ab0e](https://github.com/cds-snc/ai-answers/commit/1c3ab0ebd5fd3cc640172d561d60c02b6a531287))


### Bug Fixes

* **deps:** add @aws-sdk/s3-request-presigner required by flydrive s3 ([ce6d5f5](https://github.com/cds-snc/ai-answers/commit/ce6d5f5951e068db6490a469aa1683ad28ef9f1b))
* finetuning ([0f5e1ef](https://github.com/cds-snc/ai-answers/commit/0f5e1efb9bdb756875ae647f4aedc480a496f047))
* health-infobase download required ([d082855](https://github.com/cds-snc/ai-answers/commit/d082855ee65e80e98e6807ed6f2046fc7e7a20b1))
* protect against post log levels ([f1c6333](https://github.com/cds-snc/ai-answers/commit/f1c63337e25eb6d3324f66b5d9e78d4b9d903bfe))
* remove confidence download-max ([46e3f42](https://github.com/cds-snc/ai-answers/commit/46e3f4227df21b9c21f8a86668b699799d43c767))
* remove confidenceRating from exported logs ([7d25e7a](https://github.com/cds-snc/ai-answers/commit/7d25e7a66ace92bc158ecb0069c6f89a9eefd7ec))
* remove old exploratory folder ([5936c14](https://github.com/cds-snc/ai-answers/commit/5936c14290ffe8a4ed23cd56748764ea6912a0ae))
* try flydrive ([b828b71](https://github.com/cds-snc/ai-answers/commit/b828b719a5324717050c37468bf0bda578680a48))
* tune download ([faec987](https://github.com/cds-snc/ai-answers/commit/faec987569093e91535a3202aaf4db609cf4736e))


### Miscellaneous Chores

* lint ([618f59a](https://github.com/cds-snc/ai-answers/commit/618f59a80775737a85a84f7c552b11000f22080e))

## [1.96.0](https://github.com/cds-snc/ai-answers/compare/v1.95.0...v1.96.0) (2026-02-06)


### Features

* e2e redaction tests, for regex ([1195d73](https://github.com/cds-snc/ai-answers/commit/1195d735c369afc3decb29dbbd15eb3ba9d605c3))
* test results to gitignore ([1631bce](https://github.com/cds-snc/ai-answers/commit/1631bce2afb6f9df9a3bef4ff92873b01ecbfbd7))
* update bot detection and test harness ([fdc59d8](https://github.com/cds-snc/ai-answers/commit/fdc59d801edc1237de41ed4245b44e50e6eef919))


### Bug Fixes

* make sure test passes ([3707545](https://github.com/cds-snc/ai-answers/commit/37075454c318b7fb08363e554acf6b43ca410305))
* race condition when authenticated ([6954af7](https://github.com/cds-snc/ai-answers/commit/6954af71d88a783f94aee8927b9ec17d4cab9bd1))
* repair failing tests ([025059e](https://github.com/cds-snc/ai-answers/commit/025059e3d9b53360df2750c594da5ca189f9d3c1))
* update path for backoff.js ([97619cd](https://github.com/cds-snc/ai-answers/commit/97619cd03de2031b3aba0a5178aaeec70b066187))
* Update to remove unneeded refernces ([179791c](https://github.com/cds-snc/ai-answers/commit/179791c205da1f47b3a70d55439226c7eb1a6d96))


### Miscellaneous Chores

* all tests passing ([efa32b9](https://github.com/cds-snc/ai-answers/commit/efa32b97e67b9f6ced6e535c5c5b7ae273407949))
* fix utils folders ([71d6fc8](https://github.com/cds-snc/ai-answers/commit/71d6fc8ea0a70b19592ea36434d7074ccc4dadb6))
* remove accidentally tracked .terraform modules ([ae21eef](https://github.com/cds-snc/ai-answers/commit/ae21eefbfe0c8c99dfb95adf8eb5a587091131cc))
* Remove all unused workflow files and technical debt. ([d649019](https://github.com/cds-snc/ai-answers/commit/d649019b8258475b4d12163291edb4aa3e4f17ee))
* remove unused labels ([6de8b98](https://github.com/cds-snc/ai-answers/commit/6de8b989e3c442f33625015e967b72d0cc5e8c8a))
* remove unused test ([3ad64db](https://github.com/cds-snc/ai-answers/commit/3ad64db41609f7a73da19907327e7ea0e364d7c6))

## [1.95.0](https://github.com/cds-snc/ai-answers/compare/v1.94.0...v1.95.0) (2026-02-06)


### Features

* add AgentFactory for creating various AI agents with tool integration and callback tracking. ([ee51d5f](https://github.com/cds-snc/ai-answers/commit/ee51d5f67c3cd12b0b17f533be5c4e7e5acd0f56))
* Implement batch upload functionality with configurable AI models, search providers, and workflows, along with new agent and embedding services. ([b0160bf](https://github.com/cds-snc/ai-answers/commit/b0160bfd25c5e20e3e71dacf694fd79d086ff069))
* Introduce configurable AI agents with tools, a chat options UI for model and workflow selection, an embedding service, and a batch upload component. ([2f7cf02](https://github.com/cds-snc/ai-answers/commit/2f7cf02b2ff421f5c22ce071d930c15210f2d8d8))


### Miscellaneous Chores

* **deps:** bump jsonpath from 1.1.1 to 1.2.0 ([efcd273](https://github.com/cds-snc/ai-answers/commit/efcd27390423a63cad992b9bcd9b322af99444a1))
* **deps:** bump jsonpath from 1.1.1 to 1.2.0 ([5db3818](https://github.com/cds-snc/ai-answers/commit/5db38186922a3c86790f975d392c95b24c73bfe4))

## [1.94.0](https://github.com/cds-snc/ai-answers/compare/v1.93.2...v1.94.0) (2026-02-04)


### Features

* Add GPT-5 mini and nano models to config ([8ebd03f](https://github.com/cds-snc/ai-answers/commit/8ebd03f0242afb4932fec7414e72a2529c14e771))
* configure reasoning effort (low) for GPT-5 models ([5d01ede](https://github.com/cds-snc/ai-answers/commit/5d01ede13b5325a3d47de59d75568ed271c4c4c6))
* configure reasoning effort (low) for GPT-5 models ([ed84c35](https://github.com/cds-snc/ai-answers/commit/ed84c3539f219c5103240abb50a9000bef0daee5))


### Bug Fixes

* **deps:** upgrade all langchain packages to v1.x compatible versions ([fc8b9a3](https://github.com/cds-snc/ai-answers/commit/fc8b9a3c91578fea799d9b8ca6a28417ef42b595))


### Miscellaneous Chores

* **deps-dev:** bump eslint from 8.57.1 to 9.26.0 ([b99142b](https://github.com/cds-snc/ai-answers/commit/b99142b413354eba04de57b5630ea166f1b7dd70))
* **deps-dev:** bump eslint from 8.57.1 to 9.26.0 ([7a9505e](https://github.com/cds-snc/ai-answers/commit/7a9505e5a6841d9e5069578a75205e0a56287919))
* **deps:** bump fast-xml-parser, @aws-sdk/client-bedrock-runtime, @aws-sdk/client-s3, @aws-sdk/client-sts, @langchain/anthropic, @aws-sdk/client-sagemaker and @aws-sdk/credential-providers ([7151de0](https://github.com/cds-snc/ai-answers/commit/7151de06a133fcec643fe894d5ce4ea448511301))
* **deps:** bump fast-xml-parser, @aws-sdk/client-sagemaker and @aws-sdk/credential-providers ([ef5afa9](https://github.com/cds-snc/ai-answers/commit/ef5afa90c103c06e6e51df26b309b2928f2aeecd))
* **deps:** bump fast-xml-parser, @aws-sdk/client-sagemaker and @aws-sdk/credential-providers in /server ([993b8e3](https://github.com/cds-snc/ai-answers/commit/993b8e340e69eca3783952d32b952fea869ccdb2))

## [1.93.2](https://github.com/cds-snc/ai-answers/compare/v1.93.1...v1.93.2) (2026-02-02)


### Bug Fixes

* address T3 errors ([efb267c](https://github.com/cds-snc/ai-answers/commit/efb267c8d303cef3e3cce50cb0205e98635e9076))
* languages ([cc5c8cc](https://github.com/cds-snc/ai-answers/commit/cc5c8cca5be11a489b9bdfa05f1f9376706f564c))
* last try ([e0caf8e](https://github.com/cds-snc/ai-answers/commit/e0caf8eebf2650334da7f84dd9a3b7b2dd53ea20))
* more tweaks for errors ([a18d29e](https://github.com/cds-snc/ai-answers/commit/a18d29e65e3bc55dda41ee89e825ba0e2a432286))
* service hours ([69ec07c](https://github.com/cds-snc/ai-answers/commit/69ec07c9bf0482a8f33f0441ae00e99c5a7ce34c))

## [1.93.1](https://github.com/cds-snc/ai-answers/compare/v1.93.0...v1.93.1) (2026-01-30)


### Bug Fixes

* recover redaction patterns - used test set and manual tests ([f50729b](https://github.com/cds-snc/ai-answers/commit/f50729b253d4b5f0500473de877d22da2da6a60b))
* update doc, tweak locales ([8e53134](https://github.com/cds-snc/ai-answers/commit/8e53134798b293a2476fd567639062838190cd60))

## [1.93.0](https://github.com/cds-snc/ai-answers/compare/v1.92.0...v1.93.0) (2026-01-30)


### Features

* touch code base to test workflow ([225b417](https://github.com/cds-snc/ai-answers/commit/225b417acc9dff900119aff5bb7a03bea6e718ce))
* touch code base to test workflow ([5499d28](https://github.com/cds-snc/ai-answers/commit/5499d2874281db038d7ff6daf9881123e6c03c7c))

## [1.92.0](https://github.com/cds-snc/ai-answers/compare/v1.91.1...v1.92.0) (2026-01-28)


### Features

* add detailed axios request logging to downloadWebPage tool ([d5481d3](https://github.com/cds-snc/ai-answers/commit/d5481d3cc33013ae682f7b4c6308df984412b703))
* improve request logging with attempt log and error details ([2569127](https://github.com/cds-snc/ai-answers/commit/25691272ffc6dde6ff57dd12614af6b21dec3ccc))


### Miscellaneous Chores

* Refresh Terragrunt module cache by creating and modifying numerous module-related files. ([653dd47](https://github.com/cds-snc/ai-answers/commit/653dd47ecd3f732ace020678a243ddaaed84701e))

## [1.91.1](https://github.com/cds-snc/ai-answers/compare/v1.91.0...v1.91.1) (2026-01-27)


### Bug Fixes

* about page blog section ([aed97d9](https://github.com/cds-snc/ai-answers/commit/aed97d958440f3007947fb34e83a9ffca9d75fad))
* add instead of replace ([9b4ddc9](https://github.com/cds-snc/ai-answers/commit/9b4ddc93971cd1437a591d035b8727206c9de8c4))
* search query did NOT include grocery benefit ([c463385](https://github.com/cds-snc/ai-answers/commit/c463385f3c6d30d7edc56f1fa9a626d95682835a))
* to help with grocery rebate ([e7a43fb](https://github.com/cds-snc/ai-answers/commit/e7a43fb17647837fad92ea813fbfa1fc985f560b))
* typo add blog link ([42313e3](https://github.com/cds-snc/ai-answers/commit/42313e3f6b5b3b1d1c8b856fb5dc393bd72c2952))

## [1.91.0](https://github.com/cds-snc/ai-answers/compare/v1.90.0...v1.91.0) (2026-01-27)


### Features

* AA tracking on about page (remove components) ([4fc8197](https://github.com/cds-snc/ai-answers/commit/4fc81977190f4056faf588375821a496fb96ae74))
* can't not have title ([a0d4798](https://github.com/cds-snc/ai-answers/commit/a0d4798ce10126eec8dda454a7bdb09179784afc))
* locales ([b487975](https://github.com/cds-snc/ai-answers/commit/b487975f2fc6935ab6d5edb7c450c70b9274d24f))
* qa ([dd6c8de](https://github.com/cds-snc/ai-answers/commit/dd6c8de7b294151795778e8912f7f5f10317c1f5))
* rmv classes and title ([ae40838](https://github.com/cds-snc/ai-answers/commit/ae40838c80564812a0e8685c5d396b3fbe2f32a8))
* warning, toggle on and off-able ([0c34761](https://github.com/cds-snc/ai-answers/commit/0c347613759d17ecc46489f8dc5005d9b6b1490e))

## [1.90.0](https://github.com/cds-snc/ai-answers/compare/v1.89.0...v1.90.0) (2026-01-26)


### Features

* add S3 bucket name, ARN, and SSM parameter ARN outputs. ([0542de9](https://github.com/cds-snc/ai-answers/commit/0542de9c96df107528f0d88d77ed0498ff7e1ce4))
* Add Terragrunt modules for S3, IAM, and ECS infrastructure setup. ([a041505](https://github.com/cds-snc/ai-answers/commit/a0415054067183c3ab876aa972b60d83c7500191))
* Add VPC ID and private subnet ID input variables for S3 module. ([2a700dd](https://github.com/cds-snc/ai-answers/commit/2a700ddbacb92396760eb03356103fb6b8cd4b6e))
* Implement foundational AWS infrastructure modules, including Sentinel forwarder components, for the AI Answers project. ([323745a](https://github.com/cds-snc/ai-answers/commit/323745a3106c3f7c5190440a0fe7d231049e44ab))
* Introduce core AWS infrastructure modules for the AI Answers application, including VPC, RDS, ECS, and various security and logging components. ([6581535](https://github.com/cds-snc/ai-answers/commit/658153575c1f2d68687f278e1b2de130abe710da))
* Introduce initial Terraform modules, CI/CD workflows, and documentation for AI Answers and Sentinel forwarder infrastructure. ([b6d409b](https://github.com/cds-snc/ai-answers/commit/b6d409bd4bc747fa0fe217c39ae1f408dc8bc525))
* provision S3 storage bucket with encryption, public access block, lifecycle rules, VPC endpoint, and SSM parameter. ([a82660b](https://github.com/cds-snc/ai-answers/commit/a82660b27f2692d1080e9eeffd8e5a8c8fe1bd7a))


### Bug Fixes

* Merge container_environment blocks and add s3 to deployment workflows ([59cafdf](https://github.com/cds-snc/ai-answers/commit/59cafdffb0fee40f6f6140ab8d322e9d71e04925))
* typo ([af9075a](https://github.com/cds-snc/ai-answers/commit/af9075a86ab45ab30b8900f2acaf3aea5ae383d3))
* updates per ECCC ([101011d](https://github.com/cds-snc/ai-answers/commit/101011d411a0692a390558103122d665196064b0))


### Miscellaneous Chores

* Initialize Terragrunt/Terraform modules for the AI Answers project, including sentinel forwarder components. ([20d545e](https://github.com/cds-snc/ai-answers/commit/20d545edf3334591851aa9dd171a14c8a353bb9e))

## [1.89.0](https://github.com/cds-snc/ai-answers/compare/v1.88.1...v1.89.0) (2026-01-26)


### Features

* first draft of constitution ([b1c4222](https://github.com/cds-snc/ai-answers/commit/b1c4222af1a6e0c196b7fba1685398399e7bdffa))
* first draft of constitution ([3c6dacb](https://github.com/cds-snc/ai-answers/commit/3c6dacb636802a3123224ecaa09fee429070ca97))


### Bug Fixes

* add DRAFT ([fc048cd](https://github.com/cds-snc/ai-answers/commit/fc048cdd140e26d1a5f0309905d41fe13bb07aed))
* **build:** disable source map generation in production builds ([0085f33](https://github.com/cds-snc/ai-answers/commit/0085f33a361a82dfee578e2ee1ed8245957b3c09))
* **build:** disable source map generation in production builds ([dbff618](https://github.com/cds-snc/ai-answers/commit/dbff6186395bb3d98efeb98587c7400cccbf968b))
* edits ([8e726d3](https://github.com/cds-snc/ai-answers/commit/8e726d3b34fee9033e00969d6a594f81d99b37b9))
* edits ([7d86dc1](https://github.com/cds-snc/ai-answers/commit/7d86dc1d09c5d117f3432bddf2745ad99ceeeaf6))
* rename and update ([dde124c](https://github.com/cds-snc/ai-answers/commit/dde124ceb6b5ec8ad7e1d11451990b78640cf7e4))


### Miscellaneous Chores

* **deps:** bump lodash from 4.17.21 to 4.17.23 ([6008c45](https://github.com/cds-snc/ai-answers/commit/6008c45a825a4f8c91c1079c2b5b027c81e0e52d))

## [1.88.1](https://github.com/cds-snc/ai-answers/compare/v1.88.0...v1.88.1) (2026-01-23)


### Bug Fixes

* handle clarifying question format in integrity normalization ([9bc6ff6](https://github.com/cds-snc/ai-answers/commit/9bc6ff6f09e8dcc09a76cc59e42c6331721e517d))
* handle clarifying question format in integrity normalization ([e67e5b5](https://github.com/cds-snc/ai-answers/commit/e67e5b53749021e7d5d5881b385983ee38ff16bd))

## [1.88.0](https://github.com/cds-snc/ai-answers/compare/v1.87.2...v1.88.0) (2026-01-22)


### Features

* add conversation integrity ssrm permissions to lambda terraform ([02a6e5b](https://github.com/cds-snc/ai-answers/commit/02a6e5bd04e990e1c6691a699b6a4aefd5f667c4))
* reduce download tool timeout to 500ms ([f84d001](https://github.com/cds-snc/ai-answers/commit/f84d0010d03e77c39b3e3075cfb2131012ea9e76))
* reduce download tool timeout to 500ms ([e50a38f](https://github.com/cds-snc/ai-answers/commit/e50a38f99b069f5ebc9bfa97c614fce05e981d84))


### Bug Fixes

* add missing integrity secret to lambda deployment ([826a566](https://github.com/cds-snc/ai-answers/commit/826a5665c4aac406b20f264f522f56604dc34266))
* add missing integrity secret to lambda deployment ([f00399d](https://github.com/cds-snc/ai-answers/commit/f00399d24ed6722ae676d619f2d340c024a66d6a))

## [1.87.2](https://github.com/cds-snc/ai-answers/compare/v1.87.1...v1.87.2) (2026-01-21)


### Bug Fixes

* address declaration incorrect translation ([7fb3e90](https://github.com/cds-snc/ai-answers/commit/7fb3e90153f6020807737e58a3aa895df42dc58f))

## [1.87.1](https://github.com/cds-snc/ai-answers/compare/v1.87.0...v1.87.1) (2026-01-21)


### Bug Fixes

* add elasticache module to terraform plan jobs for production and staging workflows ([01de02b](https://github.com/cds-snc/ai-answers/commit/01de02b29030e7f785192deb438dfd338a89fe8f))
* add missing dependencies block and update apply workflows order … ([740adc6](https://github.com/cds-snc/ai-answers/commit/740adc62088b6d33727af8e04599ace54db93cdb))
* add missing dependencies block and update apply workflows order for elasticache ([44720a1](https://github.com/cds-snc/ai-answers/commit/44720a113492db9e04fb10173c166717da43c2eb))
* remove unused variables for product name, environment, and billi… ([33326b4](https://github.com/cds-snc/ai-answers/commit/33326b48da5dbde0a488a920f9792aca4013d035))
* remove unused variables for product name, environment, and billing code in elasticache inputs ([9c9a2dc](https://github.com/cds-snc/ai-answers/commit/9c9a2dc19ab7267d84b0a4ab09147c2c96d3ef7e))
* terraform fmt for elasticache module ([e6219f1](https://github.com/cds-snc/ai-answers/commit/e6219f10314ff37bbe6479b69a76e660a860a4f2))

## [1.87.0](https://github.com/cds-snc/ai-answers/compare/v1.86.0...v1.87.0) (2026-01-21)


### Features

* add elasticache redis infrastructure (t3.micro) ([8a77103](https://github.com/cds-snc/ai-answers/commit/8a7710311c86388134d047cc7bfee200b3ee08d2))
* add locale for new No option ([e880d83](https://github.com/cds-snc/ai-answers/commit/e880d83d07cb7dca44b89c7657fa771030113218))
* add new option ([57589a5](https://github.com/cds-snc/ai-answers/commit/57589a52a76669ba5669aecd8da6810bf4386991))
* create options ([92b2093](https://github.com/cds-snc/ai-answers/commit/92b20933a8aa48c32d08903f42a825f40367850a))
* dont think I need this ([94848cb](https://github.com/cds-snc/ai-answers/commit/94848cb9f921ef3d62467267bbbebece54c8cb0d))
* placeholder ([b621950](https://github.com/cds-snc/ai-answers/commit/b621950d03c3b35dfe8d224619f72a2c1513e2cf))
* put back ([809da90](https://github.com/cds-snc/ai-answers/commit/809da90d2bcd5ef29ac5ce9f7dbf8311a175e0a7))
* rerun ([1a91f71](https://github.com/cds-snc/ai-answers/commit/1a91f71ec2753912b215df51524fac5cbe27ed59))
* revert ([1839c6b](https://github.com/cds-snc/ai-answers/commit/1839c6b5a487c01702b8a2ec33507eb2c922f5ca))
* revert back ([dc8d317](https://github.com/cds-snc/ai-answers/commit/dc8d317ccbe4f43bb67160730c4ae562074a32f6))
* revert back to last stable ([c295b01](https://github.com/cds-snc/ai-answers/commit/c295b01166e46da559d56b38ca45d832d5733c3b))
* test simplifying more ([3dac2ba](https://github.com/cds-snc/ai-answers/commit/3dac2ba440f9bf65cfbc832489fa9600e3019e02))
* tweaks based on font-size ([94745f6](https://github.com/cds-snc/ai-answers/commit/94745f6cf367d19bef6ead51cfe1a3abda780093))
* use score and not string ([9d42688](https://github.com/cds-snc/ai-answers/commit/9d4268814cca8848b3d066a57f8f386b08f5494a))


### Bug Fixes

* a few more issues ([3948af5](https://github.com/cds-snc/ai-answers/commit/3948af5736bd352e86aae44fba80d3abf2ea0764))
* add CEO-BEC ([13845b8](https://github.com/cds-snc/ai-answers/commit/13845b83276c265663ff491156ce6647c3e33fd8))
* add content to JUS ([215c09f](https://github.com/cds-snc/ai-answers/commit/215c09f5946f625dfdb8505fb47977e61b782010))
* add JUSTICE as partner ([aa3b143](https://github.com/cds-snc/ai-answers/commit/aa3b1439cf2011ba599ccdda73fee1ebded9c634))
* add JUSTICE as partner ([453bf40](https://github.com/cds-snc/ai-answers/commit/453bf40a997633f50468f1df300bcd6a304502a3))
* lamda deployment failing because no access to REDIS_URL ([a5c39a7](https://github.com/cds-snc/ai-answers/commit/a5c39a72ce29f23b3586ae39e283cab99e5d3d97))
* lamda deployment failing because no access to REDIS_URL ([4b72efd](https://github.com/cds-snc/ai-answers/commit/4b72efd465ec73a998ef3d7074a9c9307d49bc62))
* trial3 issues ([0b72fae](https://github.com/cds-snc/ai-answers/commit/0b72fae10b5fbb998d69142e306a7a4cbd379110))
* typo ([6c3ef54](https://github.com/cds-snc/ai-answers/commit/6c3ef54554220c5069b2c7394492d2891342fa72))


### Miscellaneous Chores

* touch staging ssm to trigger infra workflow ([4a26a50](https://github.com/cds-snc/ai-answers/commit/4a26a5003e52d3238e1ea3676c66f35159313857))
* touch staging ssm to trigger infra workflow ([cdbcc59](https://github.com/cds-snc/ai-answers/commit/cdbcc595cb7e37a7c741a60dc0c0e3f2071767a4))

## [1.86.0](https://github.com/cds-snc/ai-answers/compare/v1.85.0...v1.86.0) (2026-01-19)


### Features

* add dev:quick script for easy local development ([b012787](https://github.com/cds-snc/ai-answers/commit/b0127876444160d92ab1a1aa08c13e57bf23043f))
* add dev:quick script for easy local development ([eb48b70](https://github.com/cds-snc/ai-answers/commit/eb48b70c76c50041ba1d7e85a43b8152dd34338d))
* show domain ([8205aba](https://github.com/cds-snc/ai-answers/commit/8205aba07b99a1177a65f5ec7a389b2f0e843b77))
* update URL truncation in filter show domain and segment ([b865db6](https://github.com/cds-snc/ai-answers/commit/b865db6365d9543d17ce8f6a98b404ef568f76b7))

## [1.85.0](https://github.com/cds-snc/ai-answers/compare/v1.84.0...v1.85.0) (2026-01-19)


### Features

* **admin:** enable eval dashboard for partners and move link to partner menu ([a730556](https://github.com/cds-snc/ai-answers/commit/a7305565074c404cf26c7211ce72d159bc24c08c))
* **admin:** split admin menu into Partner and Admin sections ([ec156f8](https://github.com/cds-snc/ai-answers/commit/ec156f8279f9751d9e307a1037068b154da349c4))
* **admin:** split admin menu into Partner and Admin sections ([0bb4f7c](https://github.com/cds-snc/ai-answers/commit/0bb4f7c8f87298514233686df3545d93e1734caf))


### Bug Fixes

* **bedrock:** use Claude 3 Haiku (ON_DEMAND) for Canada, remove US test (SCP blocked) ([6adf17a](https://github.com/cds-snc/ai-answers/commit/6adf17a60d73f8b38a5c517b2b5b161e0d158993))

## [1.84.0](https://github.com/cds-snc/ai-answers/compare/v1.83.0...v1.84.0) (2026-01-16)


### Features

* add infrastructure diagram detailing new Redis, S3, Bedrock, Azure AI Foundry, and external search service integrations. ([e42fb6c](https://github.com/cds-snc/ai-answers/commit/e42fb6ca66aa75264696c90495a0edceeee1faed))
* add workspace synchronization script ([0b055f6](https://github.com/cds-snc/ai-answers/commit/0b055f6c644c14c61e93e7b8ff6ce28a33fd5744))
* Implement ConversationIntegrityService to normalize text, seria… ([723b8be](https://github.com/cds-snc/ai-answers/commit/723b8bef4437f6eac11187a096c4874a16c89a35))
* Implement ConversationIntegrityService to normalize text, serialize history, and verify conversation integrity using HMAC-SHA256 signatures, with accompanying tests. ([e15fd0d](https://github.com/cds-snc/ai-answers/commit/e15fd0d3c819b987b2e6744fa22f9cc704815672))


### Documentation

* add infrastructure diagram with redis s3 and model providers ([a49f5ca](https://github.com/cds-snc/ai-answers/commit/a49f5cadf8825fac1e427dccaefc634f2f0dce6f))
* correct s3 placement outside vpc ([90217ec](https://github.com/cds-snc/ai-answers/commit/90217ec4d82d4954f26db6423d58715ed7ec6c65))
* fix mermaid syntax error and duplicate connection ([38151a5](https://github.com/cds-snc/ai-answers/commit/38151a5f002ce82425342c675b8879d5f81be810))

## [1.83.0](https://github.com/cds-snc/ai-answers/compare/v1.82.0...v1.83.0) (2026-01-15)


### Features

* add bedrock invoke access to ECS ([14cf4cb](https://github.com/cds-snc/ai-answers/commit/14cf4cb9f5104af143cb99e6b55e7dfeacbf511b))
* add ConnectivityService to test connections to DocumentDB, Redis, S3, Azure OpenAI, and AWS Bedrock. ([c6e1a5c](https://github.com/cds-snc/ai-answers/commit/c6e1a5c7e5e376a77401368a0bc7896863dc14bf))
* add ConnectivityService to test health of DocumentDB, Redis, S3, Azure OpenAI, and AWS Bedrock for the admin dashboard. ([9d0d6dc](https://github.com/cds-snc/ai-answers/commit/9d0d6dc6ca5d2ce09661baf29f5684440db46903))
* Add Terragrunt configurations for IAM, ECS, and SSM modules in production and staging environments to pass value of role to assume to application ([a92bb0e](https://github.com/cds-snc/ai-answers/commit/a92bb0e8d31d251ee21a1116534504390513996e))
* Implement AI chat interface, add admin and connectivity pages, … ([1dc6102](https://github.com/cds-snc/ai-answers/commit/1dc6102c5f02decfc45eac3c832b955727b3b1eb))
* Implement AI chat interface, add admin and connectivity pages, and introduce French/English localization. ([5e56a39](https://github.com/cds-snc/ai-answers/commit/5e56a398ac766b030c8c22ee02eeae84e6803b73))
* **infra:** enable Bedrock support in PR Review environments ([99d1222](https://github.com/cds-snc/ai-answers/commit/99d1222a43af549ca0f9659929fd9cca94577652))
* **infra:** expose Bedrock role and region to ECS via SSM and config… ([e3daf20](https://github.com/cds-snc/ai-answers/commit/e3daf2078f6a6d4573239e1cdef3fe8d531b65e4))
* **infra:** expose Bedrock role and region to ECS via SSM and configure IAM permissions ([8e74961](https://github.com/cds-snc/ai-answers/commit/8e74961c6968426683cab67d7cc04be7bf3f5838))


### Bug Fixes

* **bedrock:** clean up connectivity tests, hardcode ca-central-1, and include model reply in details ([3cb57f3](https://github.com/cds-snc/ai-answers/commit/3cb57f30091c6047b98cf55a888e260cd122a8d7))
* **bedrock:** switch to ca-central-1 region and update connectivity tests ([06e593e](https://github.com/cds-snc/ai-answers/commit/06e593e8644b627dc43ecfd0a8c71469d0b6a9ae))
* remove Mongo references, rewrite pipeline doc ([2642ac5](https://github.com/cds-snc/ai-answers/commit/2642ac53ba906ab9e3167f5d6f1ddcef2b0a0e19))


### Miscellaneous Chores

* **deps:** bump diff from 8.0.2 to 8.0.3 ([3695bd6](https://github.com/cds-snc/ai-answers/commit/3695bd68b534f4911c94d301d5d4ec18370474d6))
* **deps:** bump diff from 8.0.2 to 8.0.3 ([6dac8cb](https://github.com/cds-snc/ai-answers/commit/6dac8cbe713cbf27dc391eded002fb3839ad81ee))

## [1.82.0](https://github.com/cds-snc/ai-answers/compare/v1.81.0...v1.82.0) (2026-01-14)


### Features

* Add an endpoint and MongoDB aggregation pipeline to calculate and retrieve AI evaluation metrics with various filtering options. ([63da8fc](https://github.com/cds-snc/ai-answers/commit/63da8fc54e8f499f2dafe0a4d2fcf0c6603b296f))
* add API endpoint for calculating and retrieving AI evaluation metrics. ([2c2eac0](https://github.com/cds-snc/ai-answers/commit/2c2eac09304987e9816cb2c06bde6e881beb5cff))
* add API endpoint for public feedback metrics, including totals and reason breakdowns with comprehensive filtering. ([1d85557](https://github.com/cds-snc/ai-answers/commit/1d855572e1627047d6669e34b325728af11667e5))
* add API endpoint to retrieve public feedback metrics, providing totals and reasons for 'yes' and 'no' feedback with filtering capabilities. ([7ba058c](https://github.com/cds-snc/ai-answers/commit/7ba058ca97c7638b42055247bd5b0811df38fd0d))
* Add new API endpoints for expert feedback, public feedback, AI evaluation, and department metrics. ([929cfba](https://github.com/cds-snc/ai-answers/commit/929cfbaeddef703ca0113bf8609c14167efd1762))
* add new API endpoints for public feedback, sessions, usage, AI eval, departments, and expert feedback metrics. ([4763b1f](https://github.com/cds-snc/ai-answers/commit/4763b1f525e7f7122f63c39cc6dd6affe19489dd))
* add new API endpoints for various metrics including AI evaluation, departments, expert feedback, public feedback, sessions, and usage. ([b306aab](https://github.com/cds-snc/ai-answers/commit/b306aabbd895f9b44a4cf6276c3f4906b8f91f3a))
* Implement a new metrics module with shared request parsing and MongoDB aggregation pipeline stages for various metrics. ([405fc16](https://github.com/cds-snc/ai-answers/commit/405fc16ff2963b0c7e3da1e45435dae90da48e42))
* refactor of metrics now runs each view as separate query and loads in data as it comes in. ([9a9e063](https://github.com/cds-snc/ai-answers/commit/9a9e063deaed7578c8d7f03b9def1132b6f97b4b))


### Bug Fixes

* refactor of user and additonal notification panel feature of ina… ([4a231cb](https://github.com/cds-snc/ai-answers/commit/4a231cbcdfcd0f87d7cd751b5a283d66a3036eeb))
* refactor of user and additonal notification panel feature of inactive and new users. ([3703742](https://github.com/cds-snc/ai-answers/commit/3703742bcb1c841bd3cb37ec4a2029a6efb6115e))
* sanitize user input in user-users API to prevent NoSQL injection ([48398a3](https://github.com/cds-snc/ai-answers/commit/48398a3a9792278579389f4775b8f4c4c5b42eee))


### Documentation

* add evaluation service refactor plan and architecture overview ([2815809](https://github.com/cds-snc/ai-answers/commit/2815809e497db151a897fb0dc66810092ef659c3))
* add evaluation service refactor plan and architecture overview ([cec14e4](https://github.com/cds-snc/ai-answers/commit/cec14e45e0a869126e4b1e65056fe0c542f8f4cd))

## [1.81.0](https://github.com/cds-snc/ai-answers/compare/v1.80.0...v1.81.0) (2026-01-13)


### Features

* **dashboard:** add tooltip to show all departments on hover ([9574728](https://github.com/cds-snc/ai-answers/commit/9574728d544de5f2cf305291a08fa876cbfb7fd7))
* **dashboard:** display all departments with primary and count indicator ([5ee3bef](https://github.com/cds-snc/ai-answers/commit/5ee3bef9b8d48efc652997315555688124c83cc4))


### Bug Fixes

* **admin:** solve export memory limit and fix department/answerType f… ([81e0cdc](https://github.com/cds-snc/ai-answers/commit/81e0cdca75ff93edb5584ca5af09026ac58fdece))
* **admin:** solve export memory limit and fix department/answerType filter paths ([697190e](https://github.com/cds-snc/ai-answers/commit/697190e9bd82ccc0aca8636f13642f9e236ef506))
* **api:** add missing totalScore checks to dashboard aggregation expr… ([c77add1](https://github.com/cds-snc/ai-answers/commit/c77add1be40ad7149f051a56dde453536f4931c0))
* **api:** add missing totalScore checks to dashboard aggregation expressions ([76b04ed](https://github.com/cds-snc/ai-answers/commit/76b04edf3ad9712c6cc2ffb329c0d072e0a4133f))
* **api:** implement eval and answerType rollup logic with worst-case priority ([6d23876](https://github.com/cds-snc/ai-answers/commit/6d23876efe2de6c26521c1538a51a6dd10751652))
* **api:** stricter eval checks, default to null instead of correct ([48a5ac9](https://github.com/cds-snc/ai-answers/commit/48a5ac9976c38426f2da141538265dd3845c705c))
* **api:** use indexOfArray instead of  for DocumentDB compatibility ([70bfcfb](https://github.com/cds-snc/ai-answers/commit/70bfcfba1150ea4fb24e1709b3b4fdfddbc17bc0))
* **auth:** normalize email in signup and remove duplicate reset email ([b29c06f](https://github.com/cds-snc/ai-answers/commit/b29c06fca3fe7370bfaed0a9cf0a609b0d3e6f5c))
* **auth:** normalize email in signup and remove duplicate reset email ([3600578](https://github.com/cds-snc/ai-answers/commit/3600578e44499629165c5fadff2eb330e1b8614f))
* first question is error ([573e418](https://github.com/cds-snc/ai-answers/commit/573e418ce087337c07928af0d8dcd86ec3c89036))
* **graphs:** ensure GENERATING_ANSWER status is emitted in all answer paths ([ad1b101](https://github.com/cds-snc/ai-answers/commit/ad1b1010dad131fdc7dbaa10778df81e02c787fb))
* **integrity:** filter error messages and add missing graph status updates ([13fbf7f](https://github.com/cds-snc/ai-answers/commit/13fbf7fbdb8b8890130c8a0f0945b80de4e20cb0))
* **integrity:** filter out error messages from conversation history ([277613b](https://github.com/cds-snc/ai-answers/commit/277613bb182ec819b9fec846cd1edb35180ab6a0))
* **integrity:** filter out error messages from conversation history serialization ([f1434a9](https://github.com/cds-snc/ai-answers/commit/f1434a921596328a067653e81f68fb365a141933))
* ircc scenario per david - depts ([7eb0c88](https://github.com/cds-snc/ai-answers/commit/7eb0c8888317fe91e3f83ccc448e58df9e09748c))
* langgraph fixes ([7f0f9b0](https://github.com/cds-snc/ai-answers/commit/7f0f9b050d6a084776f7d7c1b96cdcb842c633bb))
* link to about content ([e027221](https://github.com/cds-snc/ai-answers/commit/e02722110f290dc9f87657eaecafba98cc9d6ac0))
* missed these ([2f34d5b](https://github.com/cds-snc/ai-answers/commit/2f34d5b03efca2d1151efc7d57f62a94016f7291))
* more download msgs ([3530fec](https://github.com/cds-snc/ai-answers/commit/3530fec5b59bbfe0f59e9351f465f26620658141))
* service canada was only in dept en ([366088f](https://github.com/cds-snc/ai-answers/commit/366088f89c8690591ed228530579b68b83001daf))
* vaguer so forces upload IRCC PGWP ([fdb7d10](https://github.com/cds-snc/ai-answers/commit/fdb7d1069fb62f6b608f91bd9fffaab5b60f03db))

## [1.80.0](https://github.com/cds-snc/ai-answers/compare/v1.79.4...v1.80.0) (2026-01-12)


### Features

* Add section for redaction settings in settings ([6e4a9a5](https://github.com/cds-snc/ai-answers/commit/6e4a9a54a33d78dc9b0a5465b3e1254455ce40fc))
* readaction service tests for migration. ([5b00d6f](https://github.com/cds-snc/ai-answers/commit/5b00d6f76257e7d27f7fcbde18ebbefd29fa69bc))
* use the database to get threat words instead of files ([7a7a16d](https://github.com/cds-snc/ai-answers/commit/7a7a16dbe3cfbb977f56717663a67d7d91c0cdb8))


### Bug Fixes

* add graphs to settings ([18ffc7b](https://github.com/cds-snc/ai-answers/commit/18ffc7bcacc9994a7a2ec689e2b2356abfc04f04))
* include historySignature in GraphClient requests for conversation integrity check ([1c2cede](https://github.com/cds-snc/ai-answers/commit/1c2cede66842ee513d107486bdffac1d89ce61a3))
* integreity check on graphs. ([021e161](https://github.com/cds-snc/ai-answers/commit/021e1619369ba4ca12ed36e0c4ba1f6dce3e10a0))
* integreity check on graphs. ([c589c0a](https://github.com/cds-snc/ai-answers/commit/c589c0ae35f0772db02222857fa15f1aac8474f0))
* remove threat words from repo ([0b32387](https://github.com/cds-snc/ai-answers/commit/0b32387de8167837b7109fad9162bb573559773e))
* **server:** resolve conversation integrity hash mismatch and context agent crash ([b585a34](https://github.com/cds-snc/ai-answers/commit/b585a3488fbb8c2e94da4bb5441355859ef2e238))
* use public endpoint for values ([daaf948](https://github.com/cds-snc/ai-answers/commit/daaf94833b07ade4f4ce0a64c68110e70b629af4))

## [1.79.4](https://github.com/cds-snc/ai-answers/compare/v1.79.3...v1.79.4) (2026-01-12)


### Bug Fixes

* pi check model and information is done in canada only ([3aa4fa6](https://github.com/cds-snc/ai-answers/commit/3aa4fa681ebc7b399e52b7e0031ec4c7a844be48))
* pi check model and information is done in canada only ([85e8879](https://github.com/cds-snc/ai-answers/commit/85e8879e1545a59c265af5aedb6046276dbc70d5))

## [1.79.3](https://github.com/cds-snc/ai-answers/compare/v1.79.2...v1.79.3) (2026-01-12)


### Bug Fixes

* add blog to About ([18780b8](https://github.com/cds-snc/ai-answers/commit/18780b8da148ddfeb42ba29387f4abcc7362ec38))
* add statcan partner ([5d830cd](https://github.com/cds-snc/ai-answers/commit/5d830cdebf0a11a8013af60af7b3b8ea822e84ae))
* add statcan partner ([76f5c60](https://github.com/cds-snc/ai-answers/commit/76f5c60492aede3cef4960aafd1b7b22b6732595))
* change cds to ceo ([3a52cbc](https://github.com/cds-snc/ai-answers/commit/3a52cbc258f41d8dc0cfd3df4b6ad9e35be26754))
* contact form label ([a2985e9](https://github.com/cds-snc/ai-answers/commit/a2985e9ed622d223abff536dd1fdc762286e35bf))
* move blog link ([57682da](https://github.com/cds-snc/ai-answers/commit/57682da5bfbfe69bf25ae3636a68e8a0b5dec071))
* translation ([ce0eb30](https://github.com/cds-snc/ai-answers/commit/ce0eb309bd3c1d376cd43d1d78b37ddd1fd549eb))
* typo on about ([0fdabc0](https://github.com/cds-snc/ai-answers/commit/0fdabc06b9a014a3205d1779936c658c4b82dfa9))

## [1.79.2](https://github.com/cds-snc/ai-answers/compare/v1.79.1...v1.79.2) (2026-01-09)


### Bug Fixes

* session variables ([9abf555](https://github.com/cds-snc/ai-answers/commit/9abf555a7cedfdf81473d8bdf2d6a4bae32a04b8))
* session variables ([5005a3f](https://github.com/cds-snc/ai-answers/commit/5005a3fbc5af1fb4061edb548d8e89616cb28361))

## [1.79.1](https://github.com/cds-snc/ai-answers/compare/v1.79.0...v1.79.1) (2026-01-09)


### Bug Fixes

* add session_secret to github ([ada4427](https://github.com/cds-snc/ai-answers/commit/ada442770aaf1fa3bca5f5211848cd3ad57dfad0))


### Miscellaneous Chores

* **deps:** bump @smithy/config-resolver, @aws-sdk/client-sagemaker and @aws-sdk/credential-providers in /server ([ba3a20b](https://github.com/cds-snc/ai-answers/commit/ba3a20bb6e193bd8c0d33bdeef4a85b34ab8db74))

## [1.79.0](https://github.com/cds-snc/ai-answers/compare/v1.78.0...v1.79.0) (2026-01-09)


### Features

* check status of index rebuilding. ([474e4b6](https://github.com/cds-snc/ai-answers/commit/474e4b6b6036b4764405884901afc3043e38fb2a))
* check status of index rebuilding. ([c722376](https://github.com/cds-snc/ai-answers/commit/c7223767945a5d5cc292d1864e3e0251c73410d3))


### Bug Fixes

* query optimization no redudant data ([7ec951e](https://github.com/cds-snc/ai-answers/commit/7ec951ee3a647d3b31f93b3794e42fa7614bdf44))

## [1.78.0](https://github.com/cds-snc/ai-answers/compare/v1.77.0...v1.78.0) (2026-01-09)


### Features

* add indexes to database schema ([3835b12](https://github.com/cds-snc/ai-answers/commit/3835b121289d224536c09aae72645e2c0d9d0364))
* add new columns to sort. ([a64004c](https://github.com/cds-snc/ai-answers/commit/a64004c81dc516c01caa5552805f98964befae97))
* add server-side streaming export for chat logs with configurable views and data flattening. ([39cf9e4](https://github.com/cds-snc/ai-answers/commit/39cf9e48fe380b0974067d09163b6f364f5f14cd))
* Add server-side streaming export for chat logs with multiple views and filtering options. ([cbf9e9b](https://github.com/cds-snc/ai-answers/commit/cbf9e9bd2902d8f3629788929993d8841dc2bc26))
* all checked function ([f261394](https://github.com/cds-snc/ai-answers/commit/f2613945a8a7f5718005115a576ccc63aaef54b4))
* answer type also checkboxes ([4253fc0](https://github.com/cds-snc/ai-answers/commit/4253fc0692851618bc003f07cf04fba9b3c71723))
* change to checkboxes ([d8c8438](https://github.com/cds-snc/ai-answers/commit/d8c843892f46f8da9692d955a037ab3e1e10dc2e))
* change to checkboxes ([3cb89ef](https://github.com/cds-snc/ai-answers/commit/3cb89ef615ee3d458af216f9f1779e7c59c5fab1))
* checkboxes ([4aace64](https://github.com/cds-snc/ai-answers/commit/4aace6402399f023ed4686d2f7f006a3bc65eb83))
* checkboxes ([e626d31](https://github.com/cds-snc/ai-answers/commit/e626d31f223daad4c29697bedb0fbea0bfb96049))
* database integrity checks ([128a8ff](https://github.com/cds-snc/ai-answers/commit/128a8ffea485e4c86dc023bb5aecb0c84f8669ed))
* detail/summary for checkboxes ([b6a7d70](https://github.com/cds-snc/ai-answers/commit/b6a7d7003bd8628c991c78653e85596db2e369a7))
* Implement server-side streaming chat log export with support for multiple formats, views, and filtering options. ([eee22ca](https://github.com/cds-snc/ai-answers/commit/eee22caf4c2eedfe7a2e0194496875e2bebeb75b))
* mb ([bc2e0ce](https://github.com/cds-snc/ai-answers/commit/bc2e0cee6288f68daa9b47f232ddb8190aaab257))
* optimie dashbaord queries ([bbf7a8f](https://github.com/cds-snc/ai-answers/commit/bbf7a8fe259a4a29becd1e6e8a20554c6f9372dc))
* optimize query ([d583b69](https://github.com/cds-snc/ai-answers/commit/d583b6990dc60e654fabfd4344a150621e53523a))
* recreate database indexes ([ae0716d](https://github.com/cds-snc/ai-answers/commit/ae0716dcf13290e030f32d40f6f3695c346c4530))
* remove auto load ([b47afb3](https://github.com/cds-snc/ai-answers/commit/b47afb3b8e1dab723dd7de5035d08db173134fec))
* standardize the loading of records. ([a7c7be7](https://github.com/cds-snc/ai-answers/commit/a7c7be709e0521049b590ffd2367fbf154e3d082))


### Bug Fixes

* clean up citation instructions ([8294d70](https://github.com/cds-snc/ai-answers/commit/8294d70f5985ecdce808b7c146e0095ba7f55c54))
* don't autoload the page ([b628ffe](https://github.com/cds-snc/ai-answers/commit/b628ffe1d4ff7b973af14548a55db8f46b175038))
* false premise citation ([88781ae](https://github.com/cds-snc/ai-answers/commit/88781ae18b58d98c54757f3502cc918f5a0a9a63))
* follow-on ([035a54b](https://github.com/cds-snc/ai-answers/commit/035a54b7fa851f3b86c7a9a6d154658b24191cd8))
* localization ([0e704ea](https://github.com/cds-snc/ai-answers/commit/0e704ea7f243463c78db11e24a2c7e764a21782d))
* overlay should stay visible on page ([2c4dec1](https://github.com/cds-snc/ai-answers/commit/2c4dec17c7950ba19387fa1e833443da2b41eb13))
* remoe cached values for panel ([e9dab56](https://github.com/cds-snc/ai-answers/commit/e9dab56467e110e8acd2ecc1678d6918007a7042))
* remove duplicate keys from database. ([a69c2d0](https://github.com/cds-snc/ai-answers/commit/a69c2d018d3de401133e7bea71f349b15c690015))
* remove totals when no apply ([4a65e04](https://github.com/cds-snc/ai-answers/commit/4a65e04251dba614e03c8d53c1ffd628cb653cc6))
* translation ([90d54ec](https://github.com/cds-snc/ai-answers/commit/90d54ec53e26e9554d584f3101a9a2d0af71e991))
* translation in manipulation ([c19cbaa](https://github.com/cds-snc/ai-answers/commit/c19cbaa6e943ed82a6f41d3ba16299963986f396))
* typo-manipulation ([2a9bdd4](https://github.com/cds-snc/ai-answers/commit/2a9bdd46f7c55794313fea106bde21ef1673a84d))

## [1.77.0](https://github.com/cds-snc/ai-answers/compare/v1.76.0...v1.77.0) (2026-01-07)


### Features

* add concept images to system card ([b8ec3d8](https://github.com/cds-snc/ai-answers/commit/b8ec3d8bdfa7d33c48258997914feb434ce87c57))
* move about content to md files ([0d099c3](https://github.com/cds-snc/ai-answers/commit/0d099c3c17b72b280585df1bebac590962bc8c7a))

## [1.76.0](https://github.com/cds-snc/ai-answers/compare/v1.75.0...v1.76.0) (2026-01-06)


### Features

* Implement password reset functionality, including sending reset emails and verifying tokens to update passwords. ([c1ef84c](https://github.com/cds-snc/ai-answers/commit/c1ef84c6401d8c5c68e1df9b5f95b1820afa6b65))
* implement TOTP-based password reset functionality across API, models, and UI. ([4e0bbb1](https://github.com/cds-snc/ai-answers/commit/4e0bbb151944a4bca54606822d5d94f492150738))
* Implement user signup, password reset, and two-factor authentication services. ([9214b5d](https://github.com/cds-snc/ai-answers/commit/9214b5dc62f0e62a7cc228fd68ebce51fcd82cc7))

## [1.75.0](https://github.com/cds-snc/ai-answers/compare/v1.74.1...v1.75.0) (2026-01-06)


### Features

* add authentication service with fetch header logic, user manage… ([926234b](https://github.com/cds-snc/ai-answers/commit/926234b4a5c85ad6a434cbff44ab2ca00eb15612))
* add authentication service with fetch header logic, user management page, and internationalized AI Answers UI ([3a18601](https://github.com/cds-snc/ai-answers/commit/3a186011fed29b81d8264d4f5204195747694043))

## [1.74.1](https://github.com/cds-snc/ai-answers/compare/v1.74.0...v1.74.1) (2026-01-06)


### Bug Fixes

* Add base URL back to settings for proper password reset ([d408eef](https://github.com/cds-snc/ai-answers/commit/d408eefb813d02125b62d1d94f852c5c1e02edeb))
* User role not set to partner ([045510c](https://github.com/cds-snc/ai-answers/commit/045510cc4109a2b5383b14a753d46b5da3c81a12))


### Miscellaneous Chores

* **deps:** bump @langchain/core from 0.3.75 to 0.3.80 ([4919327](https://github.com/cds-snc/ai-answers/commit/4919327f82c3f42e22a8abbc8bfbd45f91de6c0f))
* **deps:** bump qs and express ([81a9904](https://github.com/cds-snc/ai-answers/commit/81a9904c11147f37b3aa8c4495f1eb06d9fe4458))
* **deps:** bump qs and express ([75aedb4](https://github.com/cds-snc/ai-answers/commit/75aedb498a02d9c991e0868e02bfec369ed5390a))
* **deps:** bump storybook from 8.6.14 to 8.6.15 ([fda57b1](https://github.com/cds-snc/ai-answers/commit/fda57b1cc8ecf6de246fe0f0888996e07323fbb3))

## [1.74.0](https://github.com/cds-snc/ai-answers/compare/v1.73.0...v1.74.0) (2025-12-30)


### Features

* admin filter improvements ([0de5758](https://github.com/cds-snc/ai-answers/commit/0de575831697c6c23b463ef199283fb6b566aade))
* admin filter improvements ([7ba4f23](https://github.com/cds-snc/ai-answers/commit/7ba4f23badee4f14df7bfde08e4e27db8bc97ef1))
* cleanup ([18b26cd](https://github.com/cds-snc/ai-answers/commit/18b26cd91ab8c3d749688941e7c786bdc978a95f))
* fix hover/focus ([0526799](https://github.com/cds-snc/ai-answers/commit/0526799aea3e44aac8e45a40e97876dc2060cc45))

## [1.73.0](https://github.com/cds-snc/ai-answers/compare/v1.72.0...v1.73.0) (2025-12-30)


### Features

* cleanup dashboard ([23ad497](https://github.com/cds-snc/ai-answers/commit/23ad49739a3d91ab5e23dde4a5864a116d7bf862))
* css ([ab9f485](https://github.com/cds-snc/ai-answers/commit/ab9f4852fffee495334cc9dfdf7d76b6bf11ad11))
* css ([c0a30fe](https://github.com/cds-snc/ai-answers/commit/c0a30fed6bcc69fb8e4cbf7190ff86fc02b9cc8a))
* translation for labels ([6001db3](https://github.com/cds-snc/ai-answers/commit/6001db3f9644cf4a8f0c1ff595c885ae81f023e0))
* translation for labels in filter table ([3a0c014](https://github.com/cds-snc/ai-answers/commit/3a0c0144d7df161440086ea8456e9f31610c0ac7))

## [1.72.0](https://github.com/cds-snc/ai-answers/compare/v1.71.0...v1.72.0) (2025-12-30)


### Features

* Alt colours in filter admin ([30704ab](https://github.com/cds-snc/ai-answers/commit/30704aba0e6fae35d2c54aac88d4bcc3d2bf7a95))
* css weird ([8c7d465](https://github.com/cds-snc/ai-answers/commit/8c7d465bfc5cc3f6d95fe49af8f965055052d926))

## [1.71.0](https://github.com/cds-snc/ai-answers/compare/v1.70.9...v1.71.0) (2025-12-29)


### Features

* admin filter improvements ([617b38e](https://github.com/cds-snc/ai-answers/commit/617b38e0ea49593bfb342a55ec55ad108477c8ee))
* admin filter table improvements ([d8a3541](https://github.com/cds-snc/ai-answers/commit/d8a354124e4faae18ec55036d970c268d00607f9))
* changes to right file ([23675c1](https://github.com/cds-snc/ai-answers/commit/23675c14b82baabf1ef1cae7dfe7b2aec9076de1))
* cleanup ([7c1ec25](https://github.com/cds-snc/ai-answers/commit/7c1ec25d22f90dd0cef1a0324b08b587556dd0c4))
* css ([1b66b74](https://github.com/cds-snc/ai-answers/commit/1b66b74b930e63e440e9ea88066c1bd86119a2ee))
* css ([8560989](https://github.com/cds-snc/ai-answers/commit/8560989ef28af93fb65641f6aebe11df2e29ba65))
* css ([f3b4174](https://github.com/cds-snc/ai-answers/commit/f3b4174f9f5630c15f90cb09b55352f5b310a89e))
* fix css ([8994337](https://github.com/cds-snc/ai-answers/commit/89943377339ae81f47f8cfa07e2a21a380cbafd1))
* pills ([92e300e](https://github.com/cds-snc/ai-answers/commit/92e300ea0a3cdce7c362f38f8bee027f2034b9b5))
* reduce contrast ([aa1a965](https://github.com/cds-snc/ai-answers/commit/aa1a965a36d394fb4ff9300a8236ae03db56ad51))
* rmv ([5a7a9a4](https://github.com/cds-snc/ai-answers/commit/5a7a9a4f72dd495a3ba4d8b9f72553a5c73e974a))
* spacing ([887229e](https://github.com/cds-snc/ai-answers/commit/887229ec7e2d14f4060369f51efa963f4e3b41b8))
* spacing ([5bb89e8](https://github.com/cds-snc/ai-answers/commit/5bb89e80f049072c4eb077533fe71ddb1aace59b))
* spacing ([98dbdc3](https://github.com/cds-snc/ai-answers/commit/98dbdc3a95683835a68ca3b7244bba91791785f8))
* spacing ([6e9482b](https://github.com/cds-snc/ai-answers/commit/6e9482bccb27ff85d3bbfe48917f1ac8c00c203a))
* test ([e2a622b](https://github.com/cds-snc/ai-answers/commit/e2a622b1384bea8b05355142d18582957b172283))
* tighten fonts ([a6efc4d](https://github.com/cds-snc/ai-answers/commit/a6efc4d18bcf74da307d2bb55968d5ca58be5249))
* wrong css link ([a35bc31](https://github.com/cds-snc/ai-answers/commit/a35bc3196f882fe50e42c30e1680ad004ce42a10))

## [1.70.9](https://github.com/cds-snc/ai-answers/compare/v1.70.8...v1.70.9) (2025-12-23)


### Bug Fixes

* clear up access codes ([560412a](https://github.com/cds-snc/ai-answers/commit/560412aa111d25bc7b9599dd3d75ec04292dd04f))
* missing mailing address ([f4ca219](https://github.com/cds-snc/ai-answers/commit/f4ca2195dbd4e393c9326188d2f7bac268688fba))
* optimize scenarios and download tool use ([7251214](https://github.com/cds-snc/ai-answers/commit/72512141a3c8e43f241d744f528c9eb9e6e9fd33))
* per Udit Kumar input ([463d27d](https://github.com/cds-snc/ai-answers/commit/463d27dd48469c2dea5556576269ff35372f34b1))
* tbs calendar ([4f43fd9](https://github.com/cds-snc/ai-answers/commit/4f43fd9362a807cdae714d53f4c68877a93e5a16))

## [1.70.8](https://github.com/cds-snc/ai-answers/compare/v1.70.7...v1.70.8) (2025-12-19)


### Bug Fixes

* isc issue status cards ([f97e6d5](https://github.com/cds-snc/ai-answers/commit/f97e6d53c3c40d74da44151eca6e6e82e36b903b))
* isc issue status cards -  ([9864e37](https://github.com/cds-snc/ai-answers/commit/9864e3710e83ef9f2dba2ea66fc05720e070265d))
* tweak re photo ([f63c12b](https://github.com/cds-snc/ai-answers/commit/f63c12b8bbda1ef35c04e9b3ad51f3ad6f10ab0a))

## [1.70.7](https://github.com/cds-snc/ai-answers/compare/v1.70.6...v1.70.7) (2025-12-18)


### Bug Fixes

* copy/pasta error ([679b964](https://github.com/cds-snc/ai-answers/commit/679b964d83a481d0418173f4e1c5f2bd9c711856))
* date tweaks ([2288922](https://github.com/cds-snc/ai-answers/commit/2288922f6fa436da460c3806c947877c5a2af00b))
* optimize chat loading speed by refining document count retrieval and query execution ([a7c3649](https://github.com/cds-snc/ai-answers/commit/a7c36491b95c4a1d5f614e6732eaf86475bcc713))
* optimize chat loading speed by refining document count retrieval… ([de1d803](https://github.com/cds-snc/ai-answers/commit/de1d803a4795429db0734bd5489bf9ac1c81a927))

## [1.70.6](https://github.com/cds-snc/ai-answers/compare/v1.70.5...v1.70.6) (2025-12-18)


### Bug Fixes

* enhance chat loading speed by optimizing date handling and timez… ([4719f5f](https://github.com/cds-snc/ai-answers/commit/4719f5ffeeb8f7711670b60db51d7c1a0b26f58b))
* enhance chat loading speed by optimizing date handling and timezone support ([fef4063](https://github.com/cds-snc/ai-answers/commit/fef406380a4db6b04c72f63295e767e2c4a2110c))

## [1.70.5](https://github.com/cds-snc/ai-answers/compare/v1.70.4...v1.70.5) (2025-12-17)


### Bug Fixes

* enhance chat loading speed by optimizing database lookups and query structure ([a4ced08](https://github.com/cds-snc/ai-answers/commit/a4ced08d379d8a8629c61528c195e3f5d909000c))
* improve chat loading speed by optimizing query parameters ([5195137](https://github.com/cds-snc/ai-answers/commit/51951376e0cf1917a922fb49f755ae86a4fe7088))
* improve chat loading speed by optimizing query parameters ([5744464](https://github.com/cds-snc/ai-answers/commit/574446461fa10a99b4f706a52c2e6541779b5b49))
* optimize chat loading speed by refining query handling and filters ([8af3f30](https://github.com/cds-snc/ai-answers/commit/8af3f3066dd341bd7b7731276d0ec58ba6c68b92))

## [1.70.4](https://github.com/cds-snc/ai-answers/compare/v1.70.3...v1.70.4) (2025-12-17)


### Miscellaneous Chores

* update localization files for English and French ([524ec19](https://github.com/cds-snc/ai-answers/commit/524ec19aaec2c331d19bec4ad520a62e809bfad9))
* update localization files for English and French ([c5b5eb1](https://github.com/cds-snc/ai-answers/commit/c5b5eb1686b00c2c06c720c7e2ed3f8e33611062))

## [1.70.3](https://github.com/cds-snc/ai-answers/compare/v1.70.2...v1.70.3) (2025-12-17)


### Bug Fixes

* additional earnings ([c9c1ce3](https://github.com/cds-snc/ai-answers/commit/c9c1ce332739f2bf82268ef878315c0944449af8))
* EI prompt updates ([2442e48](https://github.com/cds-snc/ai-answers/commit/2442e48277605c26bcc67ab5e2da2686833332af))
* EI prompt updates ([03ac6d9](https://github.com/cds-snc/ai-answers/commit/03ac6d92888801b45a88aadb1c0956baba5acd09))
* reduce token load ([268191b](https://github.com/cds-snc/ai-answers/commit/268191b9879db633c560f076f11fda0d302d58c4))
* temp password issue ([6abdb13](https://github.com/cds-snc/ai-answers/commit/6abdb13064eb8f44fa4676898bd75db6394b835d))
* tweak payment dates section ([87d2d73](https://github.com/cds-snc/ai-answers/commit/87d2d7303c2295625170855d88465e6023fb9679))

## [1.70.2](https://github.com/cds-snc/ai-answers/compare/v1.70.1...v1.70.2) (2025-12-16)


### Bug Fixes

* enhance user email logging functionality ([3a96f85](https://github.com/cds-snc/ai-answers/commit/3a96f85867035c4c909914004f683874c0081f10))
* improve user email logging functionality ([cdede33](https://github.com/cds-snc/ai-answers/commit/cdede33b03117b20399dd96d07f434235502138c))
* improve user email logging functionality ([2471dae](https://github.com/cds-snc/ai-answers/commit/2471daedf831e02a3b173a0b15e7dd3880430724))

## [1.70.1](https://github.com/cds-snc/ai-answers/compare/v1.70.0...v1.70.1) (2025-12-16)


### Bug Fixes

* resolve batch restart error ([47292f3](https://github.com/cds-snc/ai-answers/commit/47292f337654ac2d01af00a87f06219b6c1663cb))
* resolve batch restart error ([585603a](https://github.com/cds-snc/ai-answers/commit/585603a2e0778440778a02875fa69dfedf670dbd))
* resolve race condition in scenario handling ([efa7e7c](https://github.com/cds-snc/ai-answers/commit/efa7e7c65114a51a3c98906ff14a5b429a20c4ca))
* resolve race condition in scenario handling ([48314ef](https://github.com/cds-snc/ai-answers/commit/48314efeaf0b366c6482ab3af44bdbbaee6b48ff))
* update user email logging functionality ([a144bcc](https://github.com/cds-snc/ai-answers/commit/a144bcc8ca9fa77feea4126f86639c6359661341))
* update user email logging functionality ([8d4edc5](https://github.com/cds-snc/ai-answers/commit/8d4edc50115b7a0a2e736b7cdbe49d3733fda84e))

## [1.70.0](https://github.com/cds-snc/ai-answers/compare/v1.69.1...v1.70.0) (2025-12-15)


### Features

* add beta to title ([a0c007b](https://github.com/cds-snc/ai-answers/commit/a0c007b9aa6a7de36bdf417ddb5b0abff5431f99))
* add beta to title ([6d99c94](https://github.com/cds-snc/ai-answers/commit/6d99c9438fc83179dc9ccd62dfa34d089d8ca03b))
* enhance categorizeExpertFeedback and filtering functions for improved score handling ([da11152](https://github.com/cds-snc/ai-answers/commit/da111520f0f532ccf65e1b2bba397478948c861d))
* enhance chat dashboard with AI evaluation and filtering capabilities ([9453238](https://github.com/cds-snc/ai-answers/commit/9453238f33e4f9f50fafbc143bf0236f5b8fff58))
* enhance EvalDashboard with new filter handling and refactor filter logic ([476c5f4](https://github.com/cds-snc/ai-answers/commit/476c5f4d82b2a8fcc7b772ca8c457d473563d92e))
* fix metadata, browser crawl for noindex, missing locale en ([59e2b4d](https://github.com/cds-snc/ai-answers/commit/59e2b4d9c58931dee0bc55acd97b6f43b959e14b))
* implement FilterPanelV2 with new filtering capabilities and update backend logic ([aac6077](https://github.com/cds-snc/ai-answers/commit/aac607716af1c4e67a4da27bafb310189c7ddb61))
* implement numeric comparison rule ([6c4defb](https://github.com/cds-snc/ai-answers/commit/6c4defba94158b858b2a590f1e4ecd327693434f))
* implement numeric comparison rule ([0188612](https://github.com/cds-snc/ai-answers/commit/01886124de6e1898b31041b91414d009c87e60ee))
* integrate local storage management for filter panel state in ChatLogsDashboard ([27058f8](https://github.com/cds-snc/ai-answers/commit/27058f81da74eb6cdd7f11ae0a000463c0a86e6c))
* metadata ([a231e24](https://github.com/cds-snc/ai-answers/commit/a231e24e796feb26e13cb6f73195bba13398f6c5))


### Bug Fixes

* new filter panel ([0882507](https://github.com/cds-snc/ai-answers/commit/088250778f08f17898efd3353fe700b0a7f7e3da))
* trial3 issues ([823ad20](https://github.com/cds-snc/ai-answers/commit/823ad20e31facad38dd841edd29f415ead2db795))
* trial3 issues ([6f3ca33](https://github.com/cds-snc/ai-answers/commit/6f3ca33f34483abc0c5bf7a009a90f8f3b97c68d))
* update aggregation expressions to return null instead of $$REMOVE for DocumentDB compatibility ([343e033](https://github.com/cds-snc/ai-answers/commit/343e033b0d4af96c18758f29272c461dce658f5f))


### Code Refactoring

* remove FilterPanelV2 component to streamline filter management ([ca837d9](https://github.com/cds-snc/ai-answers/commit/ca837d96523ba1eb5fa9b9555caac39f6b5626c6))
* simplify query parameters and improve URL filtering logic in chat filters ([1ea4667](https://github.com/cds-snc/ai-answers/commit/1ea46670ab9ee32d63a5305bfd33aee2f969b87d))

## [1.69.1](https://github.com/cds-snc/ai-answers/compare/v1.69.0...v1.69.1) (2025-12-10)


### Bug Fixes

* prompt EI always apply ([56589c9](https://github.com/cds-snc/ai-answers/commit/56589c9f38ea11525c61d85f5f46388a093f371c))
* prompt EI always apply ([822a7e7](https://github.com/cds-snc/ai-answers/commit/822a7e7ae246f3d66e5b2a6324ae799a6f55744f))

## [1.69.0](https://github.com/cds-snc/ai-answers/compare/v1.68.3...v1.69.0) (2025-12-09)


### Features

* date ([e767ca3](https://github.com/cds-snc/ai-answers/commit/e767ca343a81b5f556c31658529c5b78a3dedf37))
* date and time ([c504865](https://github.com/cds-snc/ai-answers/commit/c5048654cae54081710ffd779d80448a524e6144))
* date styles ([87ce1f9](https://github.com/cds-snc/ai-answers/commit/87ce1f99504e89ce4044b2391be767b648a84f3c))
* enhance Adobe Data Layer tracking with additional identifiers ([c47b44c](https://github.com/cds-snc/ai-answers/commit/c47b44c6ab3fd6c5db579134288ee7c12a90ecaa))
* enhance Adobe Data Layer tracking with additional identifiers ([13e98bd](https://github.com/cds-snc/ai-answers/commit/13e98bda969083b0f23c8785e53c264b098c80a0))
* enhance ExpertFeedbackPanel to support English question and sentence display ([1775277](https://github.com/cds-snc/ai-answers/commit/1775277d8189209db3394de235de05794297333e))
* fix class ([8243780](https://github.com/cds-snc/ai-answers/commit/8243780818421e39ac2217fc7f81423341dabc06))
* implement gating for similar-answer check based on prior AI replies and add unit tests ([ae13236](https://github.com/cds-snc/ai-answers/commit/ae13236819970b0c17ee48a2f9e260670513738e))
* introduce ChatAppContainer and ChatOptions components for chat functionality ([f8ac32d](https://github.com/cds-snc/ai-answers/commit/f8ac32d49a5939c649eddaa79a3d973d000d5fa8))
* sanitize question inputs and update recencyDays default value ([91fc734](https://github.com/cds-snc/ai-answers/commit/91fc734b13d48aad9276f98dc157c2f7fb1f0073))
* table text size ([1c71cad](https://github.com/cds-snc/ai-answers/commit/1c71cad9d0245a6b828cb55acfb4083fed7b2016))
* table text size, add date and time ([219ac12](https://github.com/cds-snc/ai-answers/commit/219ac128651d43923964f7730a907c2f243cad4b))


### Bug Fixes

* hide search provider selection in ChatOptions and set Google as default ([d91fa6b](https://github.com/cds-snc/ai-answers/commit/d91fa6bc3ffe5774e8dbfbca339348c2d7e13c07))
* increase maxTokens for Ranker and Azure agents and update model configuration ([ab3e2ec](https://github.com/cds-snc/ai-answers/commit/ab3e2ecabb05e72c65cafc9809ff02e7821543ea))
* normalize Set-Cookie header to apply parent domain for session cookies ([9b9a4b3](https://github.com/cds-snc/ai-answers/commit/9b9a4b31e1c30b23b4bb505da42e7e543b0c8cf7))
* set cookie domain based on parent domain in session middleware ([40572a1](https://github.com/cds-snc/ai-answers/commit/40572a1488e5806f87bca74abf81103898781193))
* set cookie domain based on parent domain in session middleware ([7800df3](https://github.com/cds-snc/ai-answers/commit/7800df31a49c6c706aee33548b7466d859dc4106))
* set default value for workflow selection in ChatOptions ([d12f7a8](https://github.com/cds-snc/ai-answers/commit/d12f7a8b3626da7f21391282aa65c9e17088c156))
* update AI selection handling in ChatOptions to hide provider selection and set default values ([20baecd](https://github.com/cds-snc/ai-answers/commit/20baecdddaa3988a64383225a3b1c5aa7b947809))
* update Set-Cookie header to ensure domain-scoped cookies are correctly set ([2e28235](https://github.com/cds-snc/ai-answers/commit/2e28235781129c4817cf3eeea505030478cb1f9e))

## [1.68.3](https://github.com/cds-snc/ai-answers/compare/v1.68.2...v1.68.3) (2025-12-05)


### Bug Fixes

* enhance chatId handling in session middleware with validation an… ([03f7d36](https://github.com/cds-snc/ai-answers/commit/03f7d3657882de177e8bf7067b302059ce64a106))
* enhance chatId handling in session middleware with validation and error logging ([f5841df](https://github.com/cds-snc/ai-answers/commit/f5841dffaa26806d519ca23c7c08c560899dadb2))
* streamline chatId handling in session middleware with improved logging and removal of redundant checks ([48b217b](https://github.com/cds-snc/ai-answers/commit/48b217ba69667d540e952ab3b4bd26e71e733f95))

## [1.68.2](https://github.com/cds-snc/ai-answers/compare/v1.68.1...v1.68.2) (2025-12-04)


### Bug Fixes

* change conditional ([99c6252](https://github.com/cds-snc/ai-answers/commit/99c6252e9f3bd8adc491f5d981bfee91ef5b4b17))
* remove unnecessary assignment in AnswerService for not-gc answer type ([32fa30c](https://github.com/cds-snc/ai-answers/commit/32fa30cdd36bc74321422b32354bee906641208f))
* remove unnecessary assignment in AnswerService for not-gc answer… ([48804bc](https://github.com/cds-snc/ai-answers/commit/48804bcb0d2efd94b16d371cfc28d031ac2d58b3))

## [1.68.1](https://github.com/cds-snc/ai-answers/compare/v1.68.0...v1.68.1) (2025-12-04)


### Bug Fixes

* malformed xml ([02db661](https://github.com/cds-snc/ai-answers/commit/02db6615fe8442d3baf4c0ac68381dc44405d84d))
* malformed xml ([52f7436](https://github.com/cds-snc/ai-answers/commit/52f7436da91658263e392100ec611403e68abe13))

## [1.68.0](https://github.com/cds-snc/ai-answers/compare/v1.67.0...v1.68.0) (2025-12-04)


### Features

* custom tooltip ([082c702](https://github.com/cds-snc/ai-answers/commit/082c70298d4acb81cee3ef10c6332bbf7ed3dd14))
* custom validity ([015ade0](https://github.com/cds-snc/ai-answers/commit/015ade01dcd95a4e60ae71bda8188ab55e8acdbd))
* fr ([13f85b8](https://github.com/cds-snc/ai-answers/commit/13f85b8c281ebfa2dc8c991216579136976d4142))
* fr for tooltip ([52e8085](https://github.com/cds-snc/ai-answers/commit/52e8085bfd716cb8f742b1de226a89df6a0b4cc4))
* fr meta ([4195dbd](https://github.com/cds-snc/ai-answers/commit/4195dbd60578916991fa8ce984f814688ad7e37a))
* fr meta ([917f7ac](https://github.com/cds-snc/ai-answers/commit/917f7acd492bdce1cfe326f45aa2652f87e9179b))
* javascript message fr ([d134716](https://github.com/cds-snc/ai-answers/commit/d134716a4bb61fcde2f124a444ccd9264380c8e9))
* more missing metadata ([b311a24](https://github.com/cds-snc/ai-answers/commit/b311a24c1a25537d796e81961c70db6f36cb2f0e))
* rmv tooltip - didn't work ([4e1cf42](https://github.com/cds-snc/ai-answers/commit/4e1cf426eb7fc8a2e06151a59e4e9be93c773564))
* safeT ([55cb466](https://github.com/cds-snc/ai-answers/commit/55cb466a44ff55d5a16a01576d1f18c5a54e3300))
* tooltip fr ([97c6f03](https://github.com/cds-snc/ai-answers/commit/97c6f035350cd0a7957d82c6a942262948222585))
* tooltip fr ([f3e0e90](https://github.com/cds-snc/ai-answers/commit/f3e0e9025f103243172cd4d294eb105400d3e1af))
* update lang tag ([4a99ccb](https://github.com/cds-snc/ai-answers/commit/4a99ccb46c9af80033b4b8c0961557f24c764e9f))

## [1.67.0](https://github.com/cds-snc/ai-answers/compare/v1.66.5...v1.67.0) (2025-12-03)


### Features

* debug ([45dfc16](https://github.com/cds-snc/ai-answers/commit/45dfc16bcd6134bd8221c25db23f0d8ec3941044))
* debugger ([6a77510](https://github.com/cds-snc/ai-answers/commit/6a7751040020b357dbf8cc657a7801544d3e5ff4))
* json ([4db1cda](https://github.com/cds-snc/ai-answers/commit/4db1cda77099c8a75916efc625ef0cfa25d109b6))
* referringURL admin ([271ed36](https://github.com/cds-snc/ai-answers/commit/271ed3600f0dc2869d78560c8cad703351775019))
* referringURL admin ([ff1a140](https://github.com/cds-snc/ai-answers/commit/ff1a140c4e2ccbb3912a60957fe5acceca06bf8c))
* rmv debug ([88b1369](https://github.com/cds-snc/ai-answers/commit/88b13691503ace5c072275ecb1e0b302d075cd39))
* rmv space ([54712ee](https://github.com/cds-snc/ai-answers/commit/54712eebe90dc43b6e5e3e0b493f1b718916dff9))
* rmv text ([9d735dc](https://github.com/cds-snc/ai-answers/commit/9d735dcd4c140d915093608a829ab1b6a55b6524))
* styling ([244371b](https://github.com/cds-snc/ai-answers/commit/244371be625ef47e0e4a1ee9e70e162cb25d994b))


### Bug Fixes

* better tagging of not-gc ([b43ed91](https://github.com/cds-snc/ai-answers/commit/b43ed91610b15c83cfba0942d20e39cd03d2cd36))
* better tagging of not-gc ([3bc232d](https://github.com/cds-snc/ai-answers/commit/3bc232d06363ef54189488367ac94ef59568a68a))
* race condition with saving chatid and saving the sesison maxAge ([e5dd982](https://github.com/cds-snc/ai-answers/commit/e5dd9822883f27a06759510b07eaf1cf5575ed58))
* race condition with saving chatid and saving the sesison maxAge ([95734dc](https://github.com/cds-snc/ai-answers/commit/95734dc383c6d16da8db6e584927398c87f75abe))

## [1.66.5](https://github.com/cds-snc/ai-answers/compare/v1.66.4...v1.66.5) (2025-12-02)


### Bug Fixes

* prevent caching for API responses ([1db7d91](https://github.com/cds-snc/ai-answers/commit/1db7d91bedd88da1d7cbf78ae3346c3208deec4c))
* prevent caching for API responses ([e5af838](https://github.com/cds-snc/ai-answers/commit/e5af8381f8420bff6e38d9df79c98dd6380dda49))

## [1.66.4](https://github.com/cds-snc/ai-answers/compare/v1.66.3...v1.66.4) (2025-12-02)


### Bug Fixes

* handle special case for no answer found on Government of Canada websites ([46c50ae](https://github.com/cds-snc/ai-answers/commit/46c50ae9d1d32a3f82b47a8f0ae9412321613669))
* implement retry logic for session reload with exponential backoff ([261fb58](https://github.com/cds-snc/ai-answers/commit/261fb585d32260c2ed6eedd1159ec8c48108d5a7))
* implement retry logic for session reload with exponential backoff ([334fc14](https://github.com/cds-snc/ai-answers/commit/334fc1430decd8b84404fe130b28c0a1e906a720))

## [1.66.3](https://github.com/cds-snc/ai-answers/compare/v1.66.2...v1.66.3) (2025-12-02)


### Bug Fixes

* enhance client referrer handling to exclude same-site referrals ([add568c](https://github.com/cds-snc/ai-answers/commit/add568ce1bea1515e27256c89c86f862e700681b))
* enhance client referrer handling to exclude same-site referrals ([21964c1](https://github.com/cds-snc/ai-answers/commit/21964c138ce421257b5d2d46f9c275f84eae93ed))
* tbs issue ([cf463ee](https://github.com/cds-snc/ai-answers/commit/cf463ee6cfdb104e34339293de8fafd5301b1cad))

## [1.66.2](https://github.com/cds-snc/ai-answers/compare/v1.66.1...v1.66.2) (2025-12-01)


### Bug Fixes

* set index option to false for static file serving ([1c5941e](https://github.com/cds-snc/ai-answers/commit/1c5941e82a42b838438427ac4e862766747a3541))
* set index option to false for static file serving ([0c7ca26](https://github.com/cds-snc/ai-answers/commit/0c7ca266e16165c64ebb38973e3c5e6c18f951eb))

## [1.66.1](https://github.com/cds-snc/ai-answers/compare/v1.66.0...v1.66.1) (2025-12-01)


### Bug Fixes

* add availability endpoint for chat session ([3a0d54c](https://github.com/cds-snc/ai-answers/commit/3a0d54cd5b55989a8827e3dbe58ee063e3d5f281))
* add availability endpoint for chat session ([a1ce313](https://github.com/cds-snc/ai-answers/commit/a1ce313a6fd062c67739d775f5964c3a4534277d))

## [1.66.0](https://github.com/cds-snc/ai-answers/compare/v1.65.2...v1.66.0) (2025-12-01)


### Features

* Add authenticated session TTL setting to session management ([24a83dc](https://github.com/cds-snc/ai-answers/commit/24a83dc70221ba47e0c9bb11491c2d4f59300407))
* Add bot detection middleware to block requests from known bots ([8af0f32](https://github.com/cds-snc/ai-answers/commit/8af0f3270f8c1f3420bb513d5b27275da6352264))
* Add bot fingerprint presence middleware to ensure visitorId in session ([d7ddb6e](https://github.com/cds-snc/ai-answers/commit/d7ddb6e9129a8d0a008e0d64874dda1ac19a11ac))
* add comprehensive authentication, chat graph execution, context search, and various chat utility APIs. ([2955a33](https://github.com/cds-snc/ai-answers/commit/2955a3305925aaa199ae98b71b133bfc2519f6b0))
* Add express-session and connect-mongo for session management ([a8f51a6](https://github.com/cds-snc/ai-answers/commit/a8f51a6bd1c743374cdb55eef5cd440b33d5f293))
* Add general settings section to settings page and localization files ([675cfbd](https://github.com/cds-snc/ai-answers/commit/675cfbd8a97b64044127657f3f4bb92052ebd6b7))
* Add metrics store type options (memory | mongo) to settings and update localization ([2a819c2](https://github.com/cds-snc/ai-answers/commit/2a819c25c1dd157cc013b7dce43da8f094a828c2))
* Add rate limiter middleware for session management ([9a695ae](https://github.com/cds-snc/ai-answers/commit/9a695ae870bc7cb569a682fd786ad6793d7c8c14))
* Add rate limiter snapshot tracking to session and metrics services ([e875ab1](https://github.com/cds-snc/ai-answers/commit/e875ab12fbf4d723a21f016314f432d7d42f10fb))
* Add session cookie max age setting to SettingsPage and localization files ([a7af780](https://github.com/cds-snc/ai-answers/commit/a7af78012837d748cb920f8a97d3dddd5ef28747))
* Add session store type options (memory | mongo) to settings and localization ([ee8079b](https://github.com/cds-snc/ai-answers/commit/ee8079bc0bfc56c29ee7c5ce5caa061a7c4d17b6))
* Allow fingerprinting endpoint to bypass visitorId check for session initialization ([8b1a071](https://github.com/cds-snc/ai-answers/commit/8b1a0715c3580e2f8f3051c1d83ce8df9848b40f))
* Enhance rate limiter middleware with dynamic configuration and reset capabilities ([6bd45a8](https://github.com/cds-snc/ai-answers/commit/6bd45a8e9d438269a2b39a374b76289b26afcae9))
* Enhance rate limiter to use existing mongoose connection and add health check endpoint ([2ab0c0f](https://github.com/cds-snc/ai-answers/commit/2ab0c0f1b511d042e6bc3838047145a1dca56504))
* Enhance session authentication checks to include passport user information ([f815bd6](https://github.com/cds-snc/ai-answers/commit/f815bd6585a8def1786cba17f0631f93de9def69))
* Enhance session middleware with dynamic TTL handling and reset capability ([de421b9](https://github.com/cds-snc/ai-answers/commit/de421b994cfcd5fe5dc66e920a517479fe707d1f))
* Implement bot detection middleware using bot-detector for enhanced bot detection ([d246057](https://github.com/cds-snc/ai-answers/commit/d246057febe613f7782f99b8827dc40db23b0f39))
* implement comprehensive session management with persistence, metrics, and rate limiting for chat and batch operations. ([ef01cdd](https://github.com/cds-snc/ai-answers/commit/ef01cdd53718ff4cc37336b9857bb7bb4e1ec8bc))
* Implement comprehensive user authentication and authorization with login, logout, signup, 2FA, and session-based middleware. ([49acbe3](https://github.com/cds-snc/ai-answers/commit/49acbe3c616f1e6c1aa2e63eca5a0272371d6530))
* Implement core application services, authentication, session ma… ([c2dc71f](https://github.com/cds-snc/ai-answers/commit/c2dc71fe0625900bfed095c4590b867651a1318c))
* Implement session availability check and active session count retrieval ([a9d2273](https://github.com/cds-snc/ai-answers/commit/a9d2273519dc3c755eb24da08d79026e205ee3b5))
* Implement session availability checks and error handling in chat components ([7a4074d](https://github.com/cds-snc/ai-answers/commit/7a4074df91655146c57fdbf1565c148459aa75a7))
* Implement session management middleware with configurable settings and hot-rebuild support ([ef4e84e](https://github.com/cds-snc/ai-answers/commit/ef4e84e5e5d6ce1f9fca998915d8a407c8851fa3))
* Implement user authentication with login, logout, signup, 2FA, and session management. ([1c5807c](https://github.com/cds-snc/ai-answers/commit/1c5807cf8c64e64beb81a37b4c099956b400690c))
* Implement user authentication with signup, login, logout, 2FA, and session management. ([b8a073a](https://github.com/cds-snc/ai-answers/commit/b8a073a7f9d565c50ad16d4e749c5aadee256bfa))
* Implement visitor fingerprinting with FingerprintJS and session integration ([f453700](https://github.com/cds-snc/ai-answers/commit/f45370091e5997f95fa9341725b135ce0c08663a))
* Persist chatId in session and update visitorId assignment in session middleware ([d302ce0](https://github.com/cds-snc/ai-answers/commit/d302ce018a4576c82bd684ef953001ba0daa9844))
* Preserve visitorId across session regeneration in login and 2FA handlers; force reload to signin on logout ([38ae50d](https://github.com/cds-snc/ai-answers/commit/38ae50dd1541826495938a3de0471e98a0d4f7ec))
* Refactor rate limiting settings into a dedicated section in the settings page and update localization files ([3337b48](https://github.com/cds-snc/ai-answers/commit/3337b4826e5dfdaf93b706e8556dd016183f1c78))
* Refactor session management by replacing SessionManagementService with ChatSessionService and ChatSessionMetricsService ([c0c4091](https://github.com/cds-snc/ai-answers/commit/c0c40913e60fc34ec8b9001f694c5b6b3b3bfdc5))
* Remove session cleanup interval settings from the SettingsPage ([1ee1f42](https://github.com/cds-snc/ai-answers/commit/1ee1f4238a870e83c0550e19144e1d0a0df7c73d))
* Simplify chatId handling in session middleware and update rate limiter initialization ([a6fda08](https://github.com/cds-snc/ai-answers/commit/a6fda08b4b86016544df27c9d896ae474c400b54))
* Update authentication check in rate limiter middleware to support user object ([04f9932](https://github.com/cds-snc/ai-answers/commit/04f9932f15202930efd6fb99ed59228ea8b9caff))
* Update default session TTL to 10 minutes and adjust related settings in ChatSessionService ([5790c7c](https://github.com/cds-snc/ai-answers/commit/5790c7c1a19f202da039d892a7b72d99e01474ca))
* Update rate limiter persistence settings and localization for improved clarity ([9fbcba3](https://github.com/cds-snc/ai-answers/commit/9fbcba3fc03c571627f93653350a68465b45b44d))
* Update session availability checks to use session ID for improved accuracy ([7cb1fd7](https://github.com/cds-snc/ai-answers/commit/7cb1fd7126a0612cace09dfdf8a900a1c0cb1150))
* Update session management to dynamically adjust TTL and cleanup interval based on settings ([d4ffee8](https://github.com/cds-snc/ai-answers/commit/d4ffee80b98e369bdcebf16039843c71ca02ea57))


### Bug Fixes

* about ([c06cf61](https://github.com/cds-snc/ai-answers/commit/c06cf61ae0ac9243313cc7f6dd9b65b9550483da))
* Adjust bot fingerprint presence check to allow undefined URLs ([fcc9db4](https://github.com/cds-snc/ai-answers/commit/fcc9db473eb73c9a07f9816f96377f885df385fd))
* Await session save to ensure proper persistence of visitorId ([3310bdc](https://github.com/cds-snc/ai-answers/commit/3310bdce12ecf8b11b45cc5ce62fc3bf703632d6))
* Change send button type to prevent default form submission behavior ([49cabca](https://github.com/cds-snc/ai-answers/commit/49cabca4df616ff7341179298a258cb61af9a93f))
* Clean up formatting and improve session middleware configuration ([275d20d](https://github.com/cds-snc/ai-answers/commit/275d20d6f23770d0a36298dd8bbb30c1a3d6dd87))
* dates issue ([0049c63](https://github.com/cds-snc/ai-answers/commit/0049c63137a9bffd123e4adc456f4c805659d61e))
* dates status banner ([9fc1a5c](https://github.com/cds-snc/ai-answers/commit/9fc1a5c021560b9828a4b1a74314ec5312569f1b))
* Disable secure cookie setting for development environment ([cbc1f4b](https://github.com/cds-snc/ai-answers/commit/cbc1f4b74a7ca03e119503dc1fee9ced089a152e))
* Enable bot detection middleware and initialize rate limiter in session management ([8f6890c](https://github.com/cds-snc/ai-answers/commit/8f6890cc47d94841200f724de09b81beceaff838))
* Enable saveUninitialized option in session middleware and comment out rate limiter initialization ([f530310](https://github.com/cds-snc/ai-answers/commit/f53031037d2ef6ceb3b437b3e2093d4448a56d5d))
* Enhance chatId validation by reloading session if necessary ([a34ccf7](https://github.com/cds-snc/ai-answers/commit/a34ccf7db56522c99b02a62f64729acde6427302))
* Enhance cookie domain handling to prevent issues with preview environments ([9c6bbf1](https://github.com/cds-snc/ai-answers/commit/9c6bbf1287e6786fb9ab3feaa780908ac84e0ffd))
* Enhance getParentDomain function to prevent setting parent domain for known preview/cloud provider hostnames ([1e04c86](https://github.com/cds-snc/ai-answers/commit/1e04c862cd5eebbb28d4beaa2f7765607191ea0f))
* Enhance session middleware to dynamically apply cookie domain and maxAge settings ([aa5a78b](https://github.com/cds-snc/ai-answers/commit/aa5a78b58a3e349ef9e74cbdfc4fea0819e89277))
* Ensure database connection before saving chatId in session middleware ([efa0586](https://github.com/cds-snc/ai-answers/commit/efa0586cc789ac9b7b05af7124db93624a879458))
* Ensure database connection in Lambda environment before saving chat IDs ([9617fe7](https://github.com/cds-snc/ai-answers/commit/9617fe779b216db89509904f82032a7d89efd59f))
* Improve chatId validation by adding session store lookup and refactoring reload logic ([8f26b9e](https://github.com/cds-snc/ai-answers/commit/8f26b9ef6eafd1725d82b31641c81e59f8ed5677))
* Improve error message for session middleware when adding ChatId ([c68a629](https://github.com/cds-snc/ai-answers/commit/c68a6294592dfb6c12284a42afd782a0e49962be))
* Remove base URL handling from session middleware and adjust trust proxy settings ([8d3376c](https://github.com/cds-snc/ai-answers/commit/8d3376c225e0b2293fe5b266dee52beda7965f27))
* Remove base URL state and related handlers from SettingsPage component ([b556dc1](https://github.com/cds-snc/ai-answers/commit/b556dc1ed895274df5d9b3431fe452450dcfd26d))
* Remove heuristic to avoid setting parent domain for known preview/cloud provider hostnames in cookie utility ([f6c152e](https://github.com/cds-snc/ai-answers/commit/f6c152ea293f55f264bcfdab38e36726869edc6b))
* Remove redundant database connection check in session middleware ([a8a6fc6](https://github.com/cds-snc/ai-answers/commit/a8a6fc6af8eb61d2be7c8aa392f5750705962886))
* Remove unnecessary database connection check in session middleware ([4c3fac3](https://github.com/cds-snc/ai-answers/commit/4c3fac3048d211b81a3bf219669b24f08d89be6d))
* Restore bot fingerprint presence check in middleware ([f5a4864](https://github.com/cds-snc/ai-answers/commit/f5a4864da4d20298c7bc0c78605a73bb27c65fdb))
* Scope bot-related middleware to '/api' route ([65c9585](https://github.com/cds-snc/ai-answers/commit/65c95859827ab0aac84b964bc37a32a4a6390796))
* Scope bot-related middleware to '/api' route ([8d07083](https://github.com/cds-snc/ai-answers/commit/8d070835dbb2f3fa684039932d733c0f004829df))
* Trust proxy setting for AWS Lambda environments ([673ae70](https://github.com/cds-snc/ai-answers/commit/673ae70f39dbd1b280ba31b06ed55f9261af671a))
* Update AI provider setting from 'openai' to 'azure' in ChatAppContainer ([ec91ac3](https://github.com/cds-snc/ai-answers/commit/ec91ac3b59ba52310a49cb116b7b47a3be955b9c))
* Update default rate limiter persistence from 'memory' to 'mongo' ([b4fbafb](https://github.com/cds-snc/ai-answers/commit/b4fbafb7cdcc0cc34e2c8d4296873ab197905861))
* Update default session store from 'memory' to 'mongo' in session middleware configuration ([3c9c92c](https://github.com/cds-snc/ai-answers/commit/3c9c92caf09abe23c13ed0408454c678fac78063))
* Update MongoDB session store to use dbConnect for client promise ([3c77a10](https://github.com/cds-snc/ai-answers/commit/3c77a10c57964d570cb78c582f7e5402ec838260))
* Update session middleware to conditionally set cookie domain based on dynamic domain resolution ([329029d](https://github.com/cds-snc/ai-answers/commit/329029d63923eaadb9510b5ad91a5caaacd143cc))
* Update session middleware to dynamically determine secure cookie setting and enhance rate limiter configuration ([7e2d0e9](https://github.com/cds-snc/ai-answers/commit/7e2d0e98ea68c424a675cb49051572bd4298e61c))
* Update session middleware to dynamically set cookie domain and adjust trust proxy settings ([ddf5e55](https://github.com/cds-snc/ai-answers/commit/ddf5e555a76ec51a21d88164df680598d29a9c62))
* Update signin redirection to use full page navigation for better reload handling ([076f6b5](https://github.com/cds-snc/ai-answers/commit/076f6b56989aef10d0b0945bf68eba3c951151f0))


### Code Refactoring

* Clean up imports in session management and authentication files ([00ac381](https://github.com/cds-snc/ai-answers/commit/00ac381ea02350fae5eb2227c90f2ab8fc586fa0))
* remove unused refresh token logic and simplify session handling ([e6ef717](https://github.com/cds-snc/ai-answers/commit/e6ef71701390ed00c4eac6d9785ab0fbf0d8e5a3))
* Update API endpoint paths for authentication and adjust session export in chat session handler ([34c79e9](https://github.com/cds-snc/ai-answers/commit/34c79e96653308630b41612c97de46eef6c4925c))
* Update session middleware to improve TTL handling and authentication logic ([0e99e34](https://github.com/cds-snc/ai-answers/commit/0e99e341df8fd2ea1b6c9340b467215481b0d916))

## [1.65.2](https://github.com/cds-snc/ai-answers/compare/v1.65.1...v1.65.2) (2025-11-28)


### Bug Fixes

* cra-clean up all ([6e5eb2c](https://github.com/cds-snc/ai-answers/commit/6e5eb2ca78bce46abf07680ada9eab279f8fd7c2))
* cra-clean up all ([f96b4da](https://github.com/cds-snc/ai-answers/commit/f96b4da9c8b5a70f428c5a0e9705c0f19af88eda))
* refactor dept list ([0a05328](https://github.com/cds-snc/ai-answers/commit/0a053287262b0cffd48f2c2829f98d086217a14f))
* refactor dept list - Tested - found dept ([9161914](https://github.com/cds-snc/ai-answers/commit/9161914521a4e5239397720132aa9ea97aeee83d))

## [1.65.1](https://github.com/cds-snc/ai-answers/compare/v1.65.0...v1.65.1) (2025-11-27)


### Bug Fixes

* ISC-scenario-guarantor ([c6f25ee](https://github.com/cds-snc/ai-answers/commit/c6f25eea9dfe8b609da849250d1c19ee3058d138))
* more translations and PII ([0efbede](https://github.com/cds-snc/ai-answers/commit/0efbede32d479f587e0f8b40559543ae5087ad6d))
* trial-prompt-issues ([391f712](https://github.com/cds-snc/ai-answers/commit/391f71293a705ff31ee632e6b485eb9a56cdcb94))
* trial-prompt-issues ([b855f17](https://github.com/cds-snc/ai-answers/commit/b855f17bc2ae3422c789b22a9d4b1abba8fa50b9))

## [1.65.0](https://github.com/cds-snc/ai-answers/compare/v1.64.0...v1.65.0) (2025-11-26)


### Features

* force infra change to take new Analytics prod url ([c428a54](https://github.com/cds-snc/ai-answers/commit/c428a54d13cc24ec4cba96e14b4dbadcb3275345))
* force infra change to take new Analytics prod url ([58907f8](https://github.com/cds-snc/ai-answers/commit/58907f8a043d528d2d9c8678b796aab8f5fed4b7))

## [1.64.0](https://github.com/cds-snc/ai-answers/compare/v1.63.0...v1.64.0) (2025-11-25)


### Features

* implement cookie utility functions for secure cookie handling a… ([0a8f31d](https://github.com/cds-snc/ai-answers/commit/0a8f31dedbf33a0f9ab4e74b52fb135f0963b045))
* implement cookie utility functions for secure cookie handling across subdomains ([5420e6b](https://github.com/cds-snc/ai-answers/commit/5420e6b800ee46a3621da482c7c75221e04717f3))


### Bug Fixes

* add early retirement section ([f82c6b3](https://github.com/cds-snc/ai-answers/commit/f82c6b37e4ec4195911ce3953ab7fc087aa48e38))
* add early retirement section ([bcb6968](https://github.com/cds-snc/ai-answers/commit/bcb69689847a7241418196a925cfe6bbdad97471))

## [1.63.0](https://github.com/cds-snc/ai-answers/compare/v1.62.0...v1.63.0) (2025-11-25)


### Features

* Add API endpoints for expert feedback management, public evaluation listings, detailed chat retrieval, and server-side logging, with enhanced authentication. ([272f0d0](https://github.com/cds-snc/ai-answers/commit/272f0d00e28a2d9ce4e174fca7994b170e1646dd))
* add authentication, evaluation, expert feedback APIs, and server infrastructure ([993fae5](https://github.com/cds-snc/ai-answers/commit/993fae59b8704598f5ea2af32cef2b303a272533))
* add batch chatId registration endpoint and integrate with batch processing ([05d206b](https://github.com/cds-snc/ai-answers/commit/05d206b02306e4a4aa3ce54587b850b1af1ba584))
* add batch chatId registration endpoint and integrate with batch… ([32bc3f4](https://github.com/cds-snc/ai-answers/commit/32bc3f43ec2e5f1efefed5317fbbc245e6f7d1d5))
* Add comprehensive authentication, evaluation, and feedback API endpoints and server setup. ([0f27f8c](https://github.com/cds-snc/ai-answers/commit/0f27f8c76cd6722781023c47356e89aa6bae335a))
* add expert feedback API endpoint and UI component for response evaluation. ([38c44b4](https://github.com/cds-snc/ai-answers/commit/38c44b4c9170169b45aa3190b4288f48eca91572))
* add model data localization in English and French ([a6cefde](https://github.com/cds-snc/ai-answers/commit/a6cefde338a24fe7abaecc3a1de1b56b71096a78))
* Add new chat API endpoints for translation, context, language detection, graph execution, messaging, PII, and reporting. ([479ae64](https://github.com/cds-snc/ai-answers/commit/479ae64069ec6405d19af92d25aaec7661eeaca4))
* Add new services, pages, and a chat workflow for session, database, and user management. ([70709be](https://github.com/cds-snc/ai-answers/commit/70709be52fcbf77e5953f43228e6dd33c1297923))
* add rules for refactoring and testing to .gitignore ([b354c93](https://github.com/cds-snc/ai-answers/commit/b354c93edef05bc4350271bcad68fa6bc7e68ecd))
* Add UsersPage component to display and manage user accounts with editable roles and statuses. ([6a067d8](https://github.com/cds-snc/ai-answers/commit/6a067d88ca8d30d203eeba2a2848c1bba142519a))
* add utility to get session bypass headers for authenticated admin users. ([69a55c2](https://github.com/cds-snc/ai-answers/commit/69a55c2c1b380adb6bd19ca29a6a58cb819b4bd5))
* build system prompt server-side and update request handling in API endpoints ([3187811](https://github.com/cds-snc/ai-answers/commit/3187811ad30a136fab975b1747f9e2f3ae9226d2))
* enhance evaluation details and translation support in chat view ([5e23f32](https://github.com/cds-snc/ai-answers/commit/5e23f3277a2b3369f3430acc71fdc48a030f950f))
* Implement advanced session management with rate limiting and capacity, add session middleware, a Users page, and a chat graph run API endpoint. ([f524495](https://github.com/cds-snc/ai-answers/commit/f52449506ed0b48abfde56f46588d80e3968fbcc))
* Implement comprehensive authentication, evaluation, and feedback management systems with new API endpoints and services. ([d56c13e](https://github.com/cds-snc/ai-answers/commit/d56c13e8d719a0d901b712d3b55417bca85e8bc7))
* Implement comprehensive user authentication with JWT, cookie-based sessions, and 2FA verification. ([49409ae](https://github.com/cds-snc/ai-answers/commit/49409ae1ab8cdaf10552a82fb8ff0b707801d7d6))
* Implement core AI chat functionality including answer processing, data persistence, and session management. ([ae33532](https://github.com/cds-snc/ai-answers/commit/ae3353292aa51472f373906ba1472e946277e0c9))
* implement core chat system with session management, graph execution, and interaction persistence APIs. ([7448fa5](https://github.com/cds-snc/ai-answers/commit/7448fa573f3bbd325d4a56903328495ebd100c45))
* Implement expert feedback functionality with new model and component, and add French and English localization. ([0091ab8](https://github.com/cds-snc/ai-answers/commit/0091ab8f7d1d94d18aba31c2842dca075eae300a))
* Implement initial backend server with API routes, middleware, and authentication. ([88b1675](https://github.com/cds-snc/ai-answers/commit/88b1675820e95723d6a675e2b6c712d9c6266dd6))
* Implement new chat system with context handling, message processing, and various API endpoints. ([a21581a](https://github.com/cds-snc/ai-answers/commit/a21581a7cecb4cb79d7759c2df1d30dcac3a7a6d))
* Implement server-side authentication middleware for JWT and client-side role-based route protection components. ([e73863c](https://github.com/cds-snc/ai-answers/commit/e73863ce674ad2adac1ef31b32b9fb234b1b0f6a))
* Implement session management middleware with JWTs, cookies, and bot detection, and create a Users page. ([9ff7f70](https://github.com/cds-snc/ai-answers/commit/9ff7f704981ccd19b6357ab97f8eb00826fd0db4))
* Implement session management, authentication, streaming chat graph API, and a users page. ([17305e6](https://github.com/cds-snc/ai-answers/commit/17305e65c4f4989340130ec5a708ccc839a9e4c3))
* Implement updated authentication system with user roles, 2FA, and new API endpoints for evaluation and feedback management. ([627a296](https://github.com/cds-snc/ai-answers/commit/627a29684715884f2be001479bf4d1ec2045be49))
* introduce core AI answer services, multi-provider API integrations, and administrative pages. ([08f1c55](https://github.com/cds-snc/ai-answers/commit/08f1c558ca4a7039f3caf46df74914ca0f9f035a))
* move context system prompt to agents/prompts and update imports ([34beadf](https://github.com/cds-snc/ai-answers/commit/34beadf258f2d7849771bcb7b8980f67e03c00e6))
* move context system prompt to agents/prompts and update imports ([25eaeb2](https://github.com/cds-snc/ai-answers/commit/25eaeb28bb82de4049d776c93f6e3efdd578f96b))
* Remove deprecated chat-session endpoint and update related documentation ([b33d7ac](https://github.com/cds-snc/ai-answers/commit/b33d7ac7fa3324a77753d51138d268bfa13758bd))
* Replace deprecated chat-session endpoint with chat-session-info and update related references ([fb7c0e4](https://github.com/cds-snc/ai-answers/commit/fb7c0e4e8df746dd7cb23a5e5a7749fc843349b1))
* update context directory resolution and add fallback MongoDB URI for documentation generator ([19a0c1d](https://github.com/cds-snc/ai-answers/commit/19a0c1d5c50ae152f0874cad00946082d49b53f9))
* update file paths to use server-side copies in extract_domains and generate-system-prompt-documentation scripts ([cec6dc6](https://github.com/cds-snc/ai-answers/commit/cec6dc611a6c211de5bf77bdfcf2640d02dd8e11))
* update import paths for scenarios to use new directory structure ([59b7d05](https://github.com/cds-snc/ai-answers/commit/59b7d051370566bdddb6f41e8706d0f2107d5d16))


### Bug Fixes

* docs-shoot-scenarios ([a43c6cd](https://github.com/cds-snc/ai-answers/commit/a43c6cd241ccba20eab18a4c3032b19468d4da4c))
* docs-shoot-scenarios ([694088d](https://github.com/cds-snc/ai-answers/commit/694088da7a1a73b79382271be0a1bc4be33bac69))
* enhance cookie security settings and update localization for set… ([cf75926](https://github.com/cds-snc/ai-answers/commit/cf7592621c0f22eb67aa074708c8c11f536c1483))
* enhance cookie security settings and update localization for settings page ([f7b14b5](https://github.com/cds-snc/ai-answers/commit/f7b14b5db76055de803a14ff172484092fa44f9a))
* Enhance security by managing chatId server-side and updating related handlers ([debf4ca](https://github.com/cds-snc/ai-answers/commit/debf4ca10666c200395c10f294864f219b48043a))
* Enhance session metrics tracking and normalize creditsLeft for session-level visibility ([28cff3e](https://github.com/cds-snc/ai-answers/commit/28cff3e75c6ec18c4a15e5c5fdcf655a22bbbd2b))
* more clean up ([3f2729d](https://github.com/cds-snc/ai-answers/commit/3f2729d8880d99e412b6bf528c52c53129e052f2))
* more updates ([db5191c](https://github.com/cds-snc/ai-answers/commit/db5191cf4263ca4b1d922d82f1fe049fcf10718c))
* more-docs ([3873360](https://github.com/cds-snc/ai-answers/commit/3873360ab30efc7d01a93f7adf18e11df7afe711))
* readme architecture ([2f546e3](https://github.com/cds-snc/ai-answers/commit/2f546e37e96891d3bc629eea99efd0b52d7f86a4))
* Update authentication response and clean up session handling for improved security ([30d93d9](https://github.com/cds-snc/ai-answers/commit/30d93d9cc8d6bf82a24abfa75ffc163153f49aed))
* update context handling to include language in requests and improve system prompt loading ([bfa3858](https://github.com/cds-snc/ai-answers/commit/bfa3858c9856224201e75e7612923928e7caeeb6))
* update system card ([357eee4](https://github.com/cds-snc/ai-answers/commit/357eee4c33439aebdec7aa82b1917ede0b208c39))


### Code Refactoring

* remove unused context agent imports from server.js ([d51c887](https://github.com/cds-snc/ai-answers/commit/d51c887786fff71a10d230e795f887ee13d05f59))
* remove unused context agent imports from server.js ([6c37591](https://github.com/cds-snc/ai-answers/commit/6c37591a503c1d84be09ad1c33a885c16cb930bf))
* Update chat report handler to improve export structure and maintainability ([b7587ec](https://github.com/cds-snc/ai-answers/commit/b7587ec4e9d2b068b9dc9bdcb578529a67a8c82c))

## [1.62.0](https://github.com/cds-snc/ai-answers/compare/v1.61.1...v1.62.0) (2025-11-20)


### Features

* scroll on short messages ([7f8b931](https://github.com/cds-snc/ai-answers/commit/7f8b931107ac23a8a1f01683bb7c9b3d8c803065))

## [1.61.1](https://github.com/cds-snc/ai-answers/compare/v1.61.0...v1.61.1) (2025-11-19)


### Bug Fixes

* cra and follow-up ([235e326](https://github.com/cds-snc/ai-answers/commit/235e326c31dd574f0385b6cc0e2b12704a7afdd6))
* cra cuts ([f0e44ec](https://github.com/cds-snc/ai-answers/commit/f0e44ec14086293e8ab377c50ba1232bfbce9fda))
* fin and cds ([590789b](https://github.com/cds-snc/ai-answers/commit/590789b4f5b11c122ba9f922c97edd1e8e7fc5fc))
* ircc direct deposit ([01b53d5](https://github.com/cds-snc/ai-answers/commit/01b53d5b940f186218f98f69dbecd85516464b0b))

## [1.61.0](https://github.com/cds-snc/ai-answers/compare/v1.60.1...v1.61.0) (2025-11-19)


### Features

* fix conflict ([2e98b4c](https://github.com/cds-snc/ai-answers/commit/2e98b4c61b0c19dfe63234814b12f4d97e0bb170))
* scroll ([574411b](https://github.com/cds-snc/ai-answers/commit/574411b5888f0a555f3cef0de18752df8e0993a6))
* scroll css ([f7af0c4](https://github.com/cds-snc/ai-answers/commit/f7af0c4705eacac367fde58fb5f188594929e7b9))

## [1.60.1](https://github.com/cds-snc/ai-answers/compare/v1.60.0...v1.60.1) (2025-11-18)


### Bug Fixes

* cds repo ([6433604](https://github.com/cds-snc/ai-answers/commit/64336041a2c5675693c728b8967d490f8c426208))
* remove feedback survey links ([0128106](https://github.com/cds-snc/ai-answers/commit/0128106417a664d89188dd830bc637525f02007a))
* remove feedback survey links ([a70fe73](https://github.com/cds-snc/ai-answers/commit/a70fe73f1b0095a195132d213d17035b428dc5e0))

## [1.60.0](https://github.com/cds-snc/ai-answers/compare/v1.59.1...v1.60.0) (2025-11-17)


### Features

* Add Evaluation Dashboard and Admin Navigation Link ([828dbd4](https://github.com/cds-snc/ai-answers/commit/828dbd47d16e4e11a6757ea7b1f63b4e9d22d40f))
* **database:** update import functionality to support multi-collection selection and improved chunk handling ([22227f4](https://github.com/cds-snc/ai-answers/commit/22227f439770ceb2aaf80e66dd2f4c49f8a4740f))
* enhance findSimilarEmbeddingsWithFeedback to record matched interaction and chat IDs ([caa1b77](https://github.com/cds-snc/ai-answers/commit/caa1b77773eb4741789eeb2dc807c52fe56feadd))
* **eval-dashboard:** enhance search functionality and add column filters ([9cb3151](https://github.com/cds-snc/ai-answers/commit/9cb3151e6730d8980d4c3c7f9e23f1283d9099eb))
* **eval-page:** add evaluation metrics summary and refresh functionality ([22227f4](https://github.com/cds-snc/ai-answers/commit/22227f439770ceb2aaf80e66dd2f4c49f8a4740f))
* **evaluation:** enhance evaluation process with detailed stage tracking and metrics ([22227f4](https://github.com/cds-snc/ai-answers/commit/22227f439770ceb2aaf80e66dd2f4c49f8a4740f))
* **integrity-checks:** add API endpoint and UI for database integrit… ([04ff4d4](https://github.com/cds-snc/ai-answers/commit/04ff4d448a89e934bc9fcc0326c50109dd5199bb))
* **integrity-checks:** add API endpoint and UI for database integrity checks ([518d71b](https://github.com/cds-snc/ai-answers/commit/518d71bf91022137332faf789b04deb2aa2b28c8))
* **logging:** improve logging structure and add stage recording for evaluations ([22227f4](https://github.com/cds-snc/ai-answers/commit/22227f439770ceb2aaf80e66dd2f4c49f8a4740f))


### Bug Fixes

* **eval-panel:** display no-match reasons and stage timeline in evaluation results ([22227f4](https://github.com/cds-snc/ai-answers/commit/22227f439770ceb2aaf80e66dd2f4c49f8a4740f))


### Miscellaneous Chores

* **deps:** bump js-yaml from 3.14.1 to 3.14.2 ([47481ad](https://github.com/cds-snc/ai-answers/commit/47481adf25790c37edcb3a0266c0c314fb36d5be))
* **deps:** bump js-yaml from 3.14.1 to 3.14.2 ([739541e](https://github.com/cds-snc/ai-answers/commit/739541e16f922a3bd1b80bee54c314f556d9b5dc))

## [1.59.1](https://github.com/cds-snc/ai-answers/compare/v1.59.0...v1.59.1) (2025-11-16)


### Bug Fixes

* add another paragraph ([824b055](https://github.com/cds-snc/ai-answers/commit/824b0559f6151f84100983021fc1f3cf731e045d))
* more edits ([29558e4](https://github.com/cds-snc/ai-answers/commit/29558e47fcd3a80875a8143f76b0758dcd1432a8))

## [1.59.0](https://github.com/cds-snc/ai-answers/compare/v1.58.9...v1.59.0) (2025-11-13)


### Features

* enhance citation handling and analytics integration in ChatAppC… ([d559250](https://github.com/cds-snc/ai-answers/commit/d55925009bd705d5f494cc4e436d63d7c6ac43a2))
* enhance citation handling and analytics integration in ChatAppContainer ([7f7408f](https://github.com/cds-snc/ai-answers/commit/7f7408fab57cf45acb86f287cb1c84e291d6571f))
* update Adobe Analytics integration to append pageBottom script … ([aca1046](https://github.com/cds-snc/ai-answers/commit/aca1046462f6c55f8d241986688a7ce88ea27039))
* update Adobe Analytics integration to append pageBottom script after load event ([4e264f4](https://github.com/cds-snc/ai-answers/commit/4e264f4585fe31671d9c34a0ca7a26bb07f1f876))
* update Adobe Data Layer tracking for citation clicks with custom structure ([94332fa](https://github.com/cds-snc/ai-answers/commit/94332fa0484506a5c924992d50b87062eb30892d))


### Bug Fixes

* restore Adobe Analytics script in index.html ([f39640b](https://github.com/cds-snc/ai-answers/commit/f39640b7a44e7a8b6a421e0ccee9aa0a63424f87))
* update system prompt for new partners ([49e9bf1](https://github.com/cds-snc/ai-answers/commit/49e9bf134e5273880766ddef36eb47837802d9f6))

## [1.58.9](https://github.com/cds-snc/ai-answers/compare/v1.58.8...v1.58.9) (2025-11-13)


### Code Refactoring

* remove unused isLoadingSiteStatus state from HomePage compo… ([ca408e7](https://github.com/cds-snc/ai-answers/commit/ca408e7459b561cc661589af122804e1505cc2ad))

## [1.58.8](https://github.com/cds-snc/ai-answers/compare/v1.58.7...v1.58.8) (2025-11-12)


### Bug Fixes

* about and isc ([3edc440](https://github.com/cds-snc/ai-answers/commit/3edc440ee04de4fd38525a9b83ba81d9c1411626))
* about and isc ([7275db5](https://github.com/cds-snc/ai-answers/commit/7275db552911f83de658567d1868ddf9e2412622))
* contact section ([f0c1ac2](https://github.com/cds-snc/ai-answers/commit/f0c1ac27918fb73cf42eb9a04dae1d15bb5d3090))
* needed separate sentence ([0c058e5](https://github.com/cds-snc/ai-answers/commit/0c058e5ad18e752c825009144a0c338e4a4b5d42))
* typo ([66f1e8c](https://github.com/cds-snc/ai-answers/commit/66f1e8cb5b418c21f80a768af81eecbb8ba1d65a))

## [1.58.7](https://github.com/cds-snc/ai-answers/compare/v1.58.6...v1.58.7) (2025-11-11)


### Bug Fixes

* add docs about tool usage ([bcae53e](https://github.com/cds-snc/ai-answers/commit/bcae53e3886a102e02349037629e8eaf012aaead))
* scenario tweaks and about link ([d551a28](https://github.com/cds-snc/ai-answers/commit/d551a28f33f9b81aa92be4c304acb6fc19398929))
* scenario tweaks and about link ([6ee2b16](https://github.com/cds-snc/ai-answers/commit/6ee2b161e81e2215184c011dfc6105c557ee941f))
* tighten up spacing ([866906f](https://github.com/cds-snc/ai-answers/commit/866906f5a90b54750da0ede63baca2500c11b1d7))

## [1.58.6](https://github.com/cds-snc/ai-answers/compare/v1.58.5...v1.58.6) (2025-11-08)


### Miscellaneous Chores

* update database connection options for improved performance ([f980ade](https://github.com/cds-snc/ai-answers/commit/f980adebef7a357a63b326038b29e6b8921f2b32))


### Code Refactoring

* add export limit state to DatabasePage for better control over data exports ([ddcebe2](https://github.com/cds-snc/ai-answers/commit/ddcebe22c168f158a039b9bc2ea7d37cc1aae17d))
* simplify table counts retrieval by using mongoose.models instead of hard-coded model list ([f9aa2ce](https://github.com/cds-snc/ai-answers/commit/f9aa2ceee6979449470ca08da2122686f03e0107))

## [1.58.5](https://github.com/cds-snc/ai-answers/compare/v1.58.4...v1.58.5) (2025-11-06)


### Bug Fixes

* isc ([3bed3f6](https://github.com/cds-snc/ai-answers/commit/3bed3f6343f75f8bbff7d5caecf64d4df64f33df))
* isc-scenario ([fad78e8](https://github.com/cds-snc/ai-answers/commit/fad78e812ba02fc72eca50dc7c333318d8536505))

## [1.58.4](https://github.com/cds-snc/ai-answers/compare/v1.58.3...v1.58.4) (2025-11-05)


### Bug Fixes

* about and date ([370ca19](https://github.com/cds-snc/ai-answers/commit/370ca1904ff808272f95ca3790a4ce54e4890142))
* about and date ([32a8242](https://github.com/cds-snc/ai-answers/commit/32a824280ef143e6f445fc523f2c6a275df7afde))
* blocking incorrectly ([133e2cb](https://github.com/cds-snc/ai-answers/commit/133e2cb6336d28a1c5feaa9fc686148571f8983d))
* blocking incorrectly ([b516d2b](https://github.com/cds-snc/ai-answers/commit/b516d2bf6a7837ae32589fbdd48ba52468d2d70e))
* levels ([ded7737](https://github.com/cds-snc/ai-answers/commit/ded7737dd4cc220d83a3b811e5a8607e4e45ea53))
* levels ([63a0219](https://github.com/cds-snc/ai-answers/commit/63a0219cbcbbd4037df398618468b2effdfe1487))
* many tweaks and a typo ([6e8c55d](https://github.com/cds-snc/ai-answers/commit/6e8c55d254499ba57374dacd3533b8b7354afb31))
* many tweaks and a typo ([bf31b45](https://github.com/cds-snc/ai-answers/commit/bf31b45430fb856fe5ba01e2fa2d123c24321dd0))
* typo ([9c1137b](https://github.com/cds-snc/ai-answers/commit/9c1137b35bb6052498c194dbe11473dbbab7f0a3))
* typo paragraph break ([ef52ba5](https://github.com/cds-snc/ai-answers/commit/ef52ba5ab339e3721e7cd75b469a4227c4aa6eff))

## [1.58.3](https://github.com/cds-snc/ai-answers/compare/v1.58.2...v1.58.3) (2025-11-04)


### Bug Fixes

* add budget to scenarios all ([e9b59ac](https://github.com/cds-snc/ai-answers/commit/e9b59ac4a72696f92426e96955a6e126e43021e4))
* change to past tense ([b0e01bd](https://github.com/cds-snc/ai-answers/commit/b0e01bdf60d8dc5cccb72ca34e1113db6a8ac459))

## [1.58.2](https://github.com/cds-snc/ai-answers/compare/v1.58.1...v1.58.2) (2025-11-04)


### Bug Fixes

* context ([62c262a](https://github.com/cds-snc/ai-answers/commit/62c262a0efbfdafa6fb701cb92337254adb6875d))
* context ([c1f9f7a](https://github.com/cds-snc/ai-answers/commit/c1f9f7a1400ebeba9eb46b0e182bb7bb1cc313b2))

## [1.58.1](https://github.com/cds-snc/ai-answers/compare/v1.58.0...v1.58.1) (2025-11-04)


### Bug Fixes

* urls ([02bfc15](https://github.com/cds-snc/ai-answers/commit/02bfc15bc3bed579f00d653c7e92e3a94eed3cac))

## [1.58.0](https://github.com/cds-snc/ai-answers/compare/v1.57.0...v1.58.0) (2025-11-04)


### Features

* make about page ([ae89ec0](https://github.com/cds-snc/ai-answers/commit/ae89ec0cb76df37a75a444dff94d2d0d83d4e442))
* make about page ([f6b6b02](https://github.com/cds-snc/ai-answers/commit/f6b6b0221539650fe20e108f23ea6007a4d3faa8))


### Bug Fixes

* aboutpage ([75dab38](https://github.com/cds-snc/ai-answers/commit/75dab3860b56389e4bbad78900a924885ef5b05a))
* add breadcrumb ([d0f4a8d](https://github.com/cds-snc/ai-answers/commit/d0f4a8d532f0999b8e961cf412291f62bcce5b53))
* budget ([c135d2a](https://github.com/cds-snc/ai-answers/commit/c135d2a66f808c6ca21d89f3e595ec30de397425))
* budget ([4f2ea95](https://github.com/cds-snc/ai-answers/commit/4f2ea95d97eecd4dc11cdcefe8906758535c893e))
* more renovation ([7050e83](https://github.com/cds-snc/ai-answers/commit/7050e8394f2c0b55a06c9fc6324329ed3adda560))

## [1.57.0](https://github.com/cds-snc/ai-answers/compare/v1.56.1...v1.57.0) (2025-11-03)


### Features

* pass englishAnswer to log file ([4750a56](https://github.com/cds-snc/ai-answers/commit/4750a56b050e313f5ed0719d84c9a9d83b307cbc))
* pass englishAnswer to log file ([be5cccd](https://github.com/cds-snc/ai-answers/commit/be5cccd9e2cf309de67b8ad276b89a0e03a77893))


### Bug Fixes

* serve Adobe Analytics URL via runtime config endpoint ([2502e27](https://github.com/cds-snc/ai-answers/commit/2502e27334ac4a7fe8b23ed483b2d8da178a9880))
* serve Adobe Analytics URL via runtime config endpoint ([b6b1b62](https://github.com/cds-snc/ai-answers/commit/b6b1b62f67695b9d6dacf417cb105946a52c14f3))

## [1.56.1](https://github.com/cds-snc/ai-answers/compare/v1.56.0...v1.56.1) (2025-11-03)


### Bug Fixes

* simplify answer formatting logic by removing targetTurnIndex and ensuring correct interaction selection ([56f762a](https://github.com/cds-snc/ai-answers/commit/56f762aa7004775356b5350f00d15f8c18a4bf00))
* simplify answer formatting logic by removing targetTurnIndex and… ([2cc81b1](https://github.com/cds-snc/ai-answers/commit/2cc81b148021137d39ffa4c88ecc18eab0498c55))

## [1.56.0](https://github.com/cds-snc/ai-answers/compare/v1.55.1...v1.56.0) (2025-11-03)


### Features

* add support for instant-match identifiers in chat interactions and responses ([459bc93](https://github.com/cds-snc/ai-answers/commit/459bc93f85f454181bb5158bc0c435dd8d5aafd1))

## [1.55.1](https://github.com/cds-snc/ai-answers/compare/v1.55.0...v1.55.1) (2025-10-31)


### Bug Fixes

* add partners and update all docs to reflect ([b11f282](https://github.com/cds-snc/ai-answers/commit/b11f282bafe198fd4750f405c3eead9efc773077))
* add partners and update all docs to reflect - merge to test in sandbox ([7259e12](https://github.com/cds-snc/ai-answers/commit/7259e12d57463297c0b9037d8c4b6959c94655c8))
* instruct to use download tool ([a223364](https://github.com/cds-snc/ai-answers/commit/a223364068ec9908db053fc777ae31d1961cac49))
* tweak fin scenario ([ae93f75](https://github.com/cds-snc/ai-answers/commit/ae93f7597d84ff067100b51b40dc4f23b1a172c4))

## [1.55.0](https://github.com/cds-snc/ai-answers/compare/v1.54.0...v1.55.0) (2025-10-31)


### Features

* implement password reset functionality with email verification ([3667079](https://github.com/cds-snc/ai-answers/commit/3667079da216b9c70ebec70793775b226c8c94d2))
* implement password reset functionality with email verification ([884852b](https://github.com/cds-snc/ai-answers/commit/884852b51ba564f4158fb41db61b4841e1f1c9e8))


### Bug Fixes

* add account number ([8d99b09](https://github.com/cds-snc/ai-answers/commit/8d99b098bd6147138cf39a8f4f3316b1a2cafc3c))
* add first nation and building name exclusions ([60ff003](https://github.com/cds-snc/ai-answers/commit/60ff003ffc1a0d27cd94274da22b2ad7748ba27c))
* cut again and simplify ([e12f8c3](https://github.com/cds-snc/ai-answers/commit/e12f8c33c869f356b7135a4ac68db56c09611662))
* let verification code go through ([ca6062d](https://github.com/cds-snc/ai-answers/commit/ca6062d438a585194c6db1e28930c844e4474f41))
* PII name elected officials news ([741056c](https://github.com/cds-snc/ai-answers/commit/741056cd68745c779eef874f4886befd8c1b8194))
* simplify PII Agent prompt for MINI ([3d01f5a](https://github.com/cds-snc/ai-answers/commit/3d01f5a70cf04783d1e3fb1b78286bd9cb0aed6c))
* simplify PII Agent prompt for MINI ([9b87890](https://github.com/cds-snc/ai-answers/commit/9b87890c82b065c72559cee513cddcc301ae9c1b))
* test set for redactions ([435719e](https://github.com/cds-snc/ai-answers/commit/435719e80d18a6811ca5b0f5b74d55abb98cbccb))


### Code Refactoring

* remove legacy email OTP fields and cleanup reset artifacts ([703dcc3](https://github.com/cds-snc/ai-answers/commit/703dcc3b8a183707f80b393795e7a74c20df7207))

## [1.54.0](https://github.com/cds-snc/ai-answers/compare/v1.53.0...v1.54.0) (2025-10-29)


### Features

* feedback ([6e922f6](https://github.com/cds-snc/ai-answers/commit/6e922f66f671a1702145f81e99cb52b25b6a16dc))
* feedback ([666bddc](https://github.com/cds-snc/ai-answers/commit/666bddc2b24f543220e5e9e5b9b1db24b9bef913))
* feedback ([2573de1](https://github.com/cds-snc/ai-answers/commit/2573de13ca9afae4eee2bb70fe2f8e9ed426deb9))
* feedback ([e017906](https://github.com/cds-snc/ai-answers/commit/e0179067b545ddfd2382299ab13f3f3ae2f93039))
* feedback ([b12aa24](https://github.com/cds-snc/ai-answers/commit/b12aa24625a1bed00d5b8d2e09ed0fa1e6eca29f))
* feedback ([035cefc](https://github.com/cds-snc/ai-answers/commit/035cefc119a7bc6e4c4c0769d375e07968869bdf))
* feedback ([1270276](https://github.com/cds-snc/ai-answers/commit/12702760a630cb30ba9e8f7f157b6555ea9db9c6))
* feedback ([964717a](https://github.com/cds-snc/ai-answers/commit/964717a45dd876e9481fe87349de9cd6cb371909))
* feedback ([5a179e6](https://github.com/cds-snc/ai-answers/commit/5a179e6c1760e209f341f3959b55825e2392c5f2))
* feedback ([cad1669](https://github.com/cds-snc/ai-answers/commit/cad16695d4321fee707ecd492c1b444b13f7dbc4))
* feedback ([1541cb8](https://github.com/cds-snc/ai-answers/commit/1541cb8f287c444b1ac469c73a6375116c0838aa))
* feedback ([949d56c](https://github.com/cds-snc/ai-answers/commit/949d56ca5062e4ca3c059e656d17cefe889da66a))
* fix missing translation ([5ddc559](https://github.com/cds-snc/ai-answers/commit/5ddc559d52c4fd4eb04ef6a29329cc836d653295))


### Bug Fixes

* feedback section ([2c33783](https://github.com/cds-snc/ai-answers/commit/2c337832f4762a6e9c20534263fefa855c59edf8))

## [1.53.0](https://github.com/cds-snc/ai-answers/compare/v1.52.1...v1.53.0) (2025-10-29)


### Features

* enhance expert feedback integration with totalScore filtering ([9b6bcc4](https://github.com/cds-snc/ai-answers/commit/9b6bcc435a903514de34066caaf0c4412ab69829))


### Bug Fixes

* remove generateContext from tools list ([ba273b1](https://github.com/cds-snc/ai-answers/commit/ba273b1b0a14a3f41def93be9fe3846699c33d7c))
* remove generateContext tool call ([a44dd1d](https://github.com/cds-snc/ai-answers/commit/a44dd1d6751f719d54b9269b50782af1419e052e))


### Miscellaneous Chores

* clean up code structure and improve readability in DefaultWithVector ([303ffbe](https://github.com/cds-snc/ai-answers/commit/303ffbe418f5e7962bb9e583a063fd9997d5b763))
* **deps:** bump playwright from 1.55.0 to 1.56.1 ([bbc8ab2](https://github.com/cds-snc/ai-answers/commit/bbc8ab2308aa37823e7e653fd99b14e33d61c207))


### Code Refactoring

* streamline context derivation logic in DefaultWorkflow ([676fdcc](https://github.com/cds-snc/ai-answers/commit/676fdcc87aa77a259f07b869d9f9d25a3dbe1d95))
* streamline context derivation logic in DefaultWorkflow ([62ed32f](https://github.com/cds-snc/ai-answers/commit/62ed32fe12a8ad43e7aa904eb381385185ffaf4e))

## [1.52.1](https://github.com/cds-snc/ai-answers/compare/v1.52.0...v1.52.1) (2025-10-29)


### Bug Fixes

* calculation errors labels and data table ([d3731b8](https://github.com/cds-snc/ai-answers/commit/d3731b892e80fae5f033ce5d14adac7c48445586))
* metrics dashboard - test in sandbox ([4e1e26c](https://github.com/cds-snc/ai-answers/commit/4e1e26c6f178068eca4026a2054d2c0c61eb2495))

## [1.52.0](https://github.com/cds-snc/ai-answers/compare/v1.51.11...v1.52.0) (2025-10-28)


### Features

* add DefaultAlwaysContext workflow and update related components ([35bbd24](https://github.com/cds-snc/ai-answers/commit/35bbd24c4328e0afea8778877a089724349348fd))
* add DefaultAlwaysContext workflow and update related components ([f83e086](https://github.com/cds-snc/ai-answers/commit/f83e0863c327671c844d8d77736146bddf074543))


### Miscellaneous Chores

* update query rewrite strategy for improved handling of translation data ([3841216](https://github.com/cds-snc/ai-answers/commit/38412165cbcdb2bbe3fa861318e53d9dd6961d49))

## [1.51.11](https://github.com/cds-snc/ai-answers/compare/v1.51.10...v1.51.11) (2025-10-28)


### Bug Fixes

* html decode from answer ([a5cba6d](https://github.com/cds-snc/ai-answers/commit/a5cba6d72e68418ab093b89c483bf8c35cfb9239))
* html decode from answer ([b667984](https://github.com/cds-snc/ai-answers/commit/b667984ebdbda1692bb67abdc322f6f7ef54379c))

## [1.51.10](https://github.com/cds-snc/ai-answers/compare/v1.51.9...v1.51.10) (2025-10-27)


### Code Refactoring

* enhance traceability by including chatId in logging and res… ([1ed0481](https://github.com/cds-snc/ai-answers/commit/1ed04813dbf3de6e22a5bf7d0e021eaf22fbeaac))
* enhance traceability by including chatId in logging and response payloads ([2bd5120](https://github.com/cds-snc/ai-answers/commit/2bd51202317e10ea57beca5342c167889b035dc0))

## [1.51.9](https://github.com/cds-snc/ai-answers/compare/v1.51.8...v1.51.9) (2025-10-27)


### Bug Fixes

* add ISED NRCan ECCC partner departments ([cc9f6cf](https://github.com/cds-snc/ai-answers/commit/cc9f6cf387bb3c675bd6c6b15fc13cbf31a697f9))
* prompts based on trial issues ([f28177f](https://github.com/cds-snc/ai-answers/commit/f28177f9ac9da07b1273ace8b97ca334e99d503a))
* prompts based on trial issues ([2f07e32](https://github.com/cds-snc/ai-answers/commit/2f07e32bea616044e5696e1cf060cf54c4f32647))

## [1.51.8](https://github.com/cds-snc/ai-answers/compare/v1.51.7...v1.51.8) (2025-10-24)


### Bug Fixes

* add page language column to datatable ([8ac3125](https://github.com/cds-snc/ai-answers/commit/8ac3125327fcf8660190764cac3218b70418ce79))
* add page language column to datatable ([58e74b9](https://github.com/cds-snc/ai-answers/commit/58e74b91d792d8644e1a699d7edc58a1c0e7325b))
* try again = get chat from chat model ([ddbbe66](https://github.com/cds-snc/ai-answers/commit/ddbbe660f0479341d5ec18373f97790747e3f297))
* try again = get chat from chat model ([59f625d](https://github.com/cds-snc/ai-answers/commit/59f625dc5563ce7ca72d32c886d0138838f54116))

## [1.51.7](https://github.com/cds-snc/ai-answers/compare/v1.51.6...v1.51.7) (2025-10-24)


### Bug Fixes

* filter for user type wasn't working ([0486965](https://github.com/cds-snc/ai-answers/commit/0486965fef264ed5f631b2e41c34ffbb235ea5ec))
* referring url wasn't displaying ([d9ca8bb](https://github.com/cds-snc/ai-answers/commit/d9ca8bbe865de209b90410b3c510e4ac52cf5ae8))
* update overview and steps ([4ebd1ed](https://github.com/cds-snc/ai-answers/commit/4ebd1ed9b3178c012dea21245a54d1daf085b338))
* view chat in original page language ([7289406](https://github.com/cds-snc/ai-answers/commit/7289406e0e0c504c57ec945c6d4db94d27e34a59))
* view chat in original page language ([e003f8b](https://github.com/cds-snc/ai-answers/commit/e003f8b87f5e5d1abe26b199b5c6f1cdf64aeab1))

## [1.51.6](https://github.com/cds-snc/ai-answers/compare/v1.51.5...v1.51.6) (2025-10-23)


### Bug Fixes

* update script and doc ([afc93d9](https://github.com/cds-snc/ai-answers/commit/afc93d9b094381bc595c6317fba201b4a1a996b5))
* update script and doc ([ef46af4](https://github.com/cds-snc/ai-answers/commit/ef46af4682f940415249c108af9e08bbdc90c044))

## [1.51.5](https://github.com/cds-snc/ai-answers/compare/v1.51.4...v1.51.5) (2025-10-23)


### Bug Fixes

* update to reflect CRA changes ([1db969f](https://github.com/cds-snc/ai-answers/commit/1db969fc68d2eee4f87a3054a8f6c28c50e5dfb4))
* update to reflect CRA changes ([3e8041e](https://github.com/cds-snc/ai-answers/commit/3e8041e3e98ca99048edcbc625602e9418bc1ffa))

## [1.51.4](https://github.com/cds-snc/ai-answers/compare/v1.51.3...v1.51.4) (2025-10-23)


### Bug Fixes

* fallback to creator email removed ([07b59ed](https://github.com/cds-snc/ai-answers/commit/07b59ed23ebaa84e741d35dcbb874b9164d4ab3e))
* remove publicEval replace with filter ([e14a3fa](https://github.com/cds-snc/ai-answers/commit/e14a3fa82e721136ebb71dbff4642dc03e3d5ae3))

## [1.51.3](https://github.com/cds-snc/ai-answers/compare/v1.51.2...v1.51.3) (2025-10-22)


### Bug Fixes

* admin and AA ([be7ecc8](https://github.com/cds-snc/ai-answers/commit/be7ecc861983a912a96da078915aa4fe9f2b0620))

## [1.51.2](https://github.com/cds-snc/ai-answers/compare/v1.51.1...v1.51.2) (2025-10-22)


### Bug Fixes

* add google searches ([3c5a7c9](https://github.com/cds-snc/ai-answers/commit/3c5a7c9f8b6278fa8c031dba3a096e435d66a06b))
* prompt and doc ([5043128](https://github.com/cds-snc/ai-answers/commit/504312898dc3577f5aa4ef2dfcd1ab2a44bfca1f))
* prompt script ([fc7a71d](https://github.com/cds-snc/ai-answers/commit/fc7a71dda9a8d2ef567fb25b76e524c1bdb0abfa))

## [1.51.1](https://github.com/cds-snc/ai-answers/compare/v1.51.0...v1.51.1) (2025-10-21)


### Bug Fixes

* add-tbs ([b5cfe9b](https://github.com/cds-snc/ai-answers/commit/b5cfe9b938e660ffdef991bdee3871549e56ae50))
* sin ([4b78501](https://github.com/cds-snc/ai-answers/commit/4b785012ca17f1532a96ed67c0b382074b36fc32))
* update docs ([41b995d](https://github.com/cds-snc/ai-answers/commit/41b995d0a516b6f856f1b8225791d614532b3371))

## [1.51.0](https://github.com/cds-snc/ai-answers/compare/v1.50.0...v1.51.0) (2025-10-21)


### Features

* system-prompt-docs ([00be0fa](https://github.com/cds-snc/ai-answers/commit/00be0fad74379b47d98f14765ea22fd5057f85bd))


### Bug Fixes

* add more prompt bits ([50735f2](https://github.com/cds-snc/ai-answers/commit/50735f2448f04ac4f140efdb8d987e15f590913f))
* add more prompt bits ([0a36852](https://github.com/cds-snc/ai-answers/commit/0a368529179145990e0a5f1e696f0ad3b438c077))
* remove-dept0-list ([40de650](https://github.com/cds-snc/ai-answers/commit/40de650aa4e3f246c68552327c177a6900e2283e))

## [1.50.0](https://github.com/cds-snc/ai-answers/compare/v1.49.0...v1.50.0) (2025-10-20)


### Features

* add dummy variable to trigger CI workflow ([baba397](https://github.com/cds-snc/ai-answers/commit/baba397957394c9738a6318c54b92fbdac80ec8b))
* add dummy variable to trigger CI workflow ([a241bdb](https://github.com/cds-snc/ai-answers/commit/a241bdbc6608fc8ee2eff6b793e29a0a4d61f11d))
* add support for translation_context in translation requests ([724285a](https://github.com/cds-snc/ai-answers/commit/724285a71fe3f4210bc64eefc6aa86284a67c4f2))
* enhance interaction retrieval to include expert feedback and never stale logic ([2dbe083](https://github.com/cds-snc/ai-answers/commit/2dbe083035f14c147367d90e0616c0ea42224bee))
* enhance translation functionality with context support ([1302656](https://github.com/cds-snc/ai-answers/commit/1302656b1590fbddfabe5b3baa4ca82f30783895))
* implement default workflow settings and update local storage ha… ([ddce375](https://github.com/cds-snc/ai-answers/commit/ddce3759918cd5216e65e1b1c69ae84e38eac9a5))
* implement default workflow settings and update local storage handling ([ba0a9d0](https://github.com/cds-snc/ai-answers/commit/ba0a9d0503f30a01b74879aea630a928ba194189))
* implement feedback expert never stale functionality with API integration and UI toggle ([7e470fc](https://github.com/cds-snc/ai-answers/commit/7e470fc759870b741d6d2f12466cd262b4b8af56))
* integrate translation context and add request context management ([65312c6](https://github.com/cds-snc/ai-answers/commit/65312c69c19dd543d28a64b0f77ff011dfb93e16))


### Bug Fixes

* cra-scenario ([99dc3ba](https://github.com/cds-snc/ai-answers/commit/99dc3baf9d06bd05d2677d18fea713d2a313b2f4))
* en version of legal advice ([d88bbc7](https://github.com/cds-snc/ai-answers/commit/d88bbc7fa598f836d82da131ffdd63b25bfe5aa4))
* extra period ([30f89b7](https://github.com/cds-snc/ai-answers/commit/30f89b75c54278fa8d9402eaba0cabfc2fe9b025))
* json labels ([5c03ad8](https://github.com/cds-snc/ai-answers/commit/5c03ad86e318ed81b166b92487e0d1c55086f086))
* json labels ([61a2d3c](https://github.com/cds-snc/ai-answers/commit/61a2d3c4858a1cc99e435ac7b0937c2b8f905754))
* legal advice ([afccce1](https://github.com/cds-snc/ai-answers/commit/afccce1f7c6500c1821f53341e74d4bd0a7c09d3))
* missed one ([ce33a8f](https://github.com/cds-snc/ai-answers/commit/ce33a8f62a99ed898b494971d6039a96c96fd646))
* not-gc ([c8656bb](https://github.com/cds-snc/ai-answers/commit/c8656bb69c700f132613633cc0dea0a0474cff20))
* prevent session reporting for unauthorized users ([a59b5b7](https://github.com/cds-snc/ai-answers/commit/a59b5b7cd2ad36196b205dd635d265e2f24c11ec))
* referring-confusion ([26bb20f](https://github.com/cds-snc/ai-answers/commit/26bb20fd5f415819457a69d76e5b31f1e8eda3ad))
* remove unsupported department check from handler ([1c9d58b](https://github.com/cds-snc/ai-answers/commit/1c9d58b1e81b16414394e04f4280ed3e26c9738c))
* search-prompt ([1768281](https://github.com/cds-snc/ai-answers/commit/1768281c5a84d284babe47d228d12645b9ebef1b))

## [1.49.0](https://github.com/cds-snc/ai-answers/compare/v1.48.2...v1.49.0) (2025-10-16)


### Features

* add-chatID-search to data table ([0c26ca0](https://github.com/cds-snc/ai-answers/commit/0c26ca08afe34a2076992c997452585cfda6e018))
* add-chatID-search to data table ([9d4c39d](https://github.com/cds-snc/ai-answers/commit/9d4c39d95c02560b2eda1ebcd1a5d30171dc0cde))


### Bug Fixes

* add to locales files ([add106d](https://github.com/cds-snc/ai-answers/commit/add106da159398354f42bc992228330eb613e2f4))

## [1.48.2](https://github.com/cds-snc/ai-answers/compare/v1.48.1...v1.48.2) (2025-10-16)


### Bug Fixes

* consistent french terminology ([7338c98](https://github.com/cds-snc/ai-answers/commit/7338c9863da1706905aa02a828add1b374b0d981))
* eval vs feedback ([ed6536c](https://github.com/cds-snc/ai-answers/commit/ed6536c4ad4f540835e12587fa64275cb48a97dd))
* hc scenario ([5ecf8af](https://github.com/cds-snc/ai-answers/commit/5ecf8af9d5e98635c3b1efb9c524ee2f15a16f62))
* try to fix health provincial issue ([8b33ce1](https://github.com/cds-snc/ai-answers/commit/8b33ce168228512ec28508581efab487dda317cd))

## [1.48.1](https://github.com/cds-snc/ai-answers/compare/v1.48.0...v1.48.1) (2025-10-16)


### Bug Fixes

* prompt and locales ([4ee5572](https://github.com/cds-snc/ai-answers/commit/4ee557217aa108e280af55bff16cde323a304bc1))
* prompt and locales ([2e1b260](https://github.com/cds-snc/ai-answers/commit/2e1b26023e960861bf71eb139cc2ce39fffd5390))

## [1.48.0](https://github.com/cds-snc/ai-answers/compare/v1.47.0...v1.48.0) (2025-10-15)


### Features

* Split SSM parameter fetching into two batches to handle AWS limits ([fff56e3](https://github.com/cds-snc/ai-answers/commit/fff56e3f051cf484adc86c2b9283501a0ede81d8))
* Split SSM parameter fetching into two batches to handle AWS limits ([bfc8b9c](https://github.com/cds-snc/ai-answers/commit/bfc8b9c0353e38bcf823976966566f489a115755))


### Bug Fixes

* hybrid-work section ([7a1ca2c](https://github.com/cds-snc/ai-answers/commit/7a1ca2cd1f76b7f1ed6aaf4aa3530cf0dfa866be))
* locale-fixes ([b2821fa](https://github.com/cds-snc/ai-answers/commit/b2821fa93064f001828fa6d27fb9a142fd9c19e4))
* locale-fixes ([f84487c](https://github.com/cds-snc/ai-answers/commit/f84487c0bfd547c13b0b0ca0bb85617bb217ab95))
* move all into new step 2 ([e6d0571](https://github.com/cds-snc/ai-answers/commit/e6d0571a1f041d3a1c03e0bfcfdb5e2d7dbf4595))
* move temporary changes into section ([4d19c57](https://github.com/cds-snc/ai-answers/commit/4d19c57553c28decf9fe3aa445c1f50f857d6119))
* move-clarifying-question-check ([dc1f53c](https://github.com/cds-snc/ai-answers/commit/dc1f53c3a7dafd4defc5c792960916a7cb2e736e))
* step numbers ([fbccd1a](https://github.com/cds-snc/ai-answers/commit/fbccd1ae6940a2ab2d9ab128884866477931e92b))

## [1.47.0](https://github.com/cds-snc/ai-answers/compare/v1.46.1...v1.47.0) (2025-10-14)


### Features

* Add GC Notify API key support across Lambda functions and Terraform configurations ([6a84885](https://github.com/cds-snc/ai-answers/commit/6a848859d137c53575bcffd9cbb95a68e3bd46c8))
* Add two-step verification support in login flow ([1106529](https://github.com/cds-snc/ai-answers/commit/110652988a7c589d344c84d6b5534ec68c630a0b))
* Disable two-factor authentication by default in settings ([9dfb58c](https://github.com/cds-snc/ai-answers/commit/9dfb58c6f2c6af21f36d259454e5bd83a04dd92f))
* Disable two-factor authentication by default in settings ([05ff867](https://github.com/cds-snc/ai-answers/commit/05ff8672242c708ffe69396fb475b8f64b938a04))
* Implement two-factor authentication settings and logic across authentication flows ([ecc1ae3](https://github.com/cds-snc/ai-answers/commit/ecc1ae3a9bbc26c62b7bf9d74f0ca9a928947088))
* Refactor PR review workflow to include Terraform apply step and environment variables ([198eb67](https://github.com/cds-snc/ai-answers/commit/198eb6784b95f343738da0889945d4f6aa53c966))
* Remove Terraform apply step from PR review workflow ([be12769](https://github.com/cds-snc/ai-answers/commit/be12769adbbcb5854800df48886a18f031729c0b))
* Remove Terraform apply step from PR review workflow ([2b85a47](https://github.com/cds-snc/ai-answers/commit/2b85a475405006538305582ea6147c17bfd73d60))

## [1.46.1](https://github.com/cds-snc/ai-answers/compare/v1.46.0...v1.46.1) (2025-10-09)


### Bug Fixes

* add check in step 3 ([1a092c7](https://github.com/cds-snc/ai-answers/commit/1a092c7ed65751d0d476c89029fea2ee07e44d95))
* prompt-clarifying-question-section ([b20e46d](https://github.com/cds-snc/ai-answers/commit/b20e46daf3eef971ae2a014d77a00f1e4d158fcf))
* remove fr words ([bdac1d7](https://github.com/cds-snc/ai-answers/commit/bdac1d7a6a7b749923041bc226a5a59289980fce))
* remove fr words ([8827735](https://github.com/cds-snc/ai-answers/commit/8827735aace5d6db32e1cb0f1df340e56c212331))

## [1.46.0](https://github.com/cds-snc/ai-answers/compare/v1.45.0...v1.46.0) (2025-10-08)


### Features

* Add overrideUserId parameter to workflows and update related functions; create scenario override test steps ([81f3362](https://github.com/cds-snc/ai-answers/commit/81f336239c3a12a51ec36167670cca529d03e1b0))
* Add overrideUserId support across workflows and services for scenario overrides ([d134923](https://github.com/cds-snc/ai-answers/commit/d1349237402e4493368095e3ac541d4b43be2404))
* Add scenario override handler and integrate with server routes ([ed78409](https://github.com/cds-snc/ai-answers/commit/ed78409a02f74a8edd683057e0a375741076c4ae))
* Add scenario overrides navigation link in AdminPage and update locale files ([16b696d](https://github.com/cds-snc/ai-answers/commit/16b696d672e3d17a315e703ad249ab6020a59690))
* Add ScenarioOverridesPage and integrate routing for scenario overrides ([211dc0c](https://github.com/cds-snc/ai-answers/commit/211dc0cc70ef6fd7c4fcd6e89eeb930c96d15df4))
* Enhance loadSystemPrompt to support scenario overrides and improve logging ([e39be5c](https://github.com/cds-snc/ai-answers/commit/e39be5cb48bd7662baa988080f8f4d4e94400a41))
* Implement ScenarioOverride model and service with caching and CRUD operations ([54943c6](https://github.com/cds-snc/ai-answers/commit/54943c6058e682f6e9aef52971594611cf6f637a))
* Implement session bypass functionality with admin role check and integrate into services ([647a4f2](https://github.com/cds-snc/ai-answers/commit/647a4f2c60c959f9e8b97dfd713f6d47bf50a408))
* Integrate AuthService for user ID retrieval and enhance message preparation with scenario overrides ([c0905a1](https://github.com/cds-snc/ai-answers/commit/c0905a1298f7573a81f0058eb51c3c6c71437722))
* Refactor ScenarioOverrideClient to ScenarioOverrideService and update related imports and usages ([9267edd](https://github.com/cds-snc/ai-answers/commit/9267edd0369058cb861dd44077c50db1fa884c03))
* Update version to 1.0.0 and add 'diff' dependency; remove setupProxy.js ([8263a9f](https://github.com/cds-snc/ai-answers/commit/8263a9ff74547cd9a1ed2be07af94748adf3d0bb))


### Bug Fixes

* edit-locales ([558680f](https://github.com/cds-snc/ai-answers/commit/558680f22469404fbf837edeb22b8455cb48b1ac))
* remove kill ([f5498f4](https://github.com/cds-snc/ai-answers/commit/f5498f409b48e0cd595250301f48b734099661f2))
* remove murdered ([3f51141](https://github.com/cds-snc/ai-answers/commit/3f5114197db87a0e9b1c24f14e6e207caa85961e))
* remove-shot-from-threatwords ([a88f873](https://github.com/cds-snc/ai-answers/commit/a88f873093f044904ba308dd92e3a4c07e875d1b))
* remove-shot-from-threatwords ([54ab53c](https://github.com/cds-snc/ai-answers/commit/54ab53cc296526d5681bf224ce5309ae96ef4894))

## [1.45.0](https://github.com/cds-snc/ai-answers/compare/v1.44.0...v1.45.0) (2025-10-06)


### Features

* Add domain extraction and filtering script for programmable search ([9dc224e](https://github.com/cds-snc/ai-answers/commit/9dc224eed44a9789594bccf1f5bdcf70a9c8cda0))
* Set default language based on hostname prefix for improved localization ([5827cfb](https://github.com/cds-snc/ai-answers/commit/5827cfbce525ce8f1508fabe232ba39cb423a1dd))


### Miscellaneous Chores

* Update logs schema for improved logging structure and performance ([d58a9bd](https://github.com/cds-snc/ai-answers/commit/d58a9bdc684789c3d1b07f77a5ce3fb3dd129816))
* Update logs schema for improved logging structure and performance ([a34d7ec](https://github.com/cds-snc/ai-answers/commit/a34d7ecd4d28b9389b76b91d411c846f27dd3969))

## [1.44.0](https://github.com/cds-snc/ai-answers/compare/v1.43.0...v1.44.0) (2025-10-02)


### Features

* Enhance session management by integrating fingerprintKey for session registration and reuse, improving session tracking and security ([6db62e6](https://github.com/cds-snc/ai-answers/commit/6db62e6b65874b9b99410de7a28fbcd5303ee7d3))
* Enhance session management to associate multiple chatIds with e… ([ad90896](https://github.com/cds-snc/ai-answers/commit/ad90896553446fbcee3525bfe67f7d98f66e1ccf))
* Enhance session management to associate multiple chatIds with existing sessions for improved tracking ([863da95](https://github.com/cds-snc/ai-answers/commit/863da95934b7697f0c16f6a664b1c2840a378d7b))

## [1.43.0](https://github.com/cds-snc/ai-answers/compare/v1.42.0...v1.43.0) (2025-09-29)


### Features

* Add new debug configuration for simultaneous server and Chrome debugging ([0558ed5](https://github.com/cds-snc/ai-answers/commit/0558ed571fb9779673289569d633bb5921e03918))
* Add session settings management with configurable TTL, cleanup interval, rate limits, and max active sessions ([e12b0e7](https://github.com/cds-snc/ai-answers/commit/e12b0e721fc7afa97267255dfa6dad1b28331bf5))
* Enhance session management by adding chatId to session registration and improving session retrieval logic ([31a2f8b](https://github.com/cds-snc/ai-answers/commit/31a2f8b4f005f8a4700ccb2f2a6ee8ceb3e5d1db))
* Enhance session reporting with error type tracking and add session metrics service ([34c9f20](https://github.com/cds-snc/ai-answers/commit/34c9f2064dc2f326acdf5f878b2b0079a837e759))
* Implement chat session availability endpoint and integrate with SessionService for site and session status checks ([1a5537c](https://github.com/cds-snc/ai-answers/commit/1a5537c5c26797dbf85ce030ddd467c8004d3c3a))
* Implement deterministic browser fingerprint utility with caching and async computation ([3c102e1](https://github.com/cds-snc/ai-answers/commit/3c102e1a278385adddefa66fef18440fad020e61))
* Implement in-memory session management with credit-based rate limiting and session tracking ([69afadf](https://github.com/cds-snc/ai-answers/commit/69afadfd4fa7421235ad19717d2cdb26e2fbf198))
* Implement proxy middleware for API requests to backend server ([0558ed5](https://github.com/cds-snc/ai-answers/commit/0558ed571fb9779673289569d633bb5921e03918))
* Integrate session handling into API endpoints with session middleware ([94d6517](https://github.com/cds-snc/ai-answers/commit/94d6517dddcf7b2ca9e6424192442ff312f97688))
* Support multiple chatIds per session in SessionManagementService and update fingerprint utility for enhanced uniqueness ([318c45e](https://github.com/cds-snc/ai-answers/commit/318c45e6d9293827060ac07eb32961204886988d))
* Update localization strings for improved clarity and consistency ([a66694d](https://github.com/cds-snc/ai-answers/commit/a66694d924a3963ec85ff98450a29fb1fdf380d4))
* Update session management to use credits instead of tokens and enhance localization for rate limits ([0116f2a](https://github.com/cds-snc/ai-answers/commit/0116f2ab15a9ae122211e373976560ae5753f1f2))


### Styles

* Improve code formatting and consistency in SessionManagementService ([7632f60](https://github.com/cds-snc/ai-answers/commit/7632f6097c3aa90d0e5fec41d9e50a94d9c350cb))


### Miscellaneous Chores

* Update localization files for improved clarity and consistency ([fd2dcda](https://github.com/cds-snc/ai-answers/commit/fd2dcda5934318dd88d63e48c847d1fc9edeadb1))


### Code Refactoring

* Simplify API URL handling to support development proxy ([0558ed5](https://github.com/cds-snc/ai-answers/commit/0558ed571fb9779673289569d633bb5921e03918))
* Simplify session management initialization by removing settings caching and loading defaults directly ([339fac6](https://github.com/cds-snc/ai-answers/commit/339fac6c02736bcb9f0bc38dfc11bdeb2e0aafc9))

## [1.42.0](https://github.com/cds-snc/ai-answers/compare/v1.41.0...v1.42.0) (2025-09-25)


### Features

* Add filter handling functionality in ChatDashboardPage ([a897c1f](https://github.com/cds-snc/ai-answers/commit/a897c1fa8782fb1b1029e006e2db9a261c2db02f))
* Add filter handling functionality in ChatDashboardPage ([241b9a2](https://github.com/cds-snc/ai-answers/commit/241b9a2f8e42e1b57107ddca0c9a73925fc9ee47))
* Enhance chat dashboard with pagination support, creator email d… ([e6ba590](https://github.com/cds-snc/ai-answers/commit/e6ba5908d9ae2fa1cfbf7cae1c4d163d5a586cc7))
* Enhance chat dashboard with pagination support, creator email display, and localization updates ([2793a86](https://github.com/cds-snc/ai-answers/commit/2793a8669f6629a0cdead08f83e820398bc72fae))
* Implement local storage management for table state in ChatDashboardPage ([e014d50](https://github.com/cds-snc/ai-answers/commit/e014d50cf1735a0b277c5fb491724a4ec7ebca03))

## [1.41.0](https://github.com/cds-snc/ai-answers/compare/v1.40.0...v1.41.0) (2025-09-23)


### Features

* Enhance chat dashboard with expert email integration and localization updates ([b7eaf14](https://github.com/cds-snc/ai-answers/commit/b7eaf14cf0616d638b8961b9dffe1be857848729))
* Update logging functionality in ChatViewer with refresh state management and localization improvements ([b24688a](https://github.com/cds-snc/ai-answers/commit/b24688ab9919b7cbe22d0538260af81a50e77e5e))


### Miscellaneous Chores

* Review and update test instructions for ask-a-question feature ([332ccce](https://github.com/cds-snc/ai-answers/commit/332ccce919166cfed502365feb3176a241a11d5d))

## [1.40.0](https://github.com/cds-snc/ai-answers/compare/v1.39.0...v1.40.0) (2025-09-22)


### Features

* Implement chat session handler with JWT token generation and se… ([f0b252c](https://github.com/cds-snc/ai-answers/commit/f0b252cd9ff1ba2d1f22a0acc0e81116ab83aac1))

## [1.39.0](https://github.com/cds-snc/ai-answers/compare/v1.38.0...v1.39.0) (2025-09-22)


### Features

* Add context, PII checking, short query validation, and translation services ([403a8d6](https://github.com/cds-snc/ai-answers/commit/403a8d66697faa86c7c78a24661a2f78929dd42d))
* Add support for DefaultWithVectorGraph workflow in ChatOptions and ChatWorkflowService ([4baa7d5](https://github.com/cds-snc/ai-answers/commit/4baa7d538fc315c24cf4f67b60b7936c8386cbee))
* Implement DefaultWithVectorGraph and related services for enhanced chat workflows ([23fcebd](https://github.com/cds-snc/ai-answers/commit/23fcebda755829ad41fecf025c571c9c9e374b45))
* Implement RedactionService with profanity, threat, and manipulation pattern handling ([eff2a06](https://github.com/cds-snc/ai-answers/commit/eff2a060b6258cee3266ab5b2fca34a2e344a367))

## [1.38.0](https://github.com/cds-snc/ai-answers/compare/v1.37.4...v1.38.0) (2025-09-22)


### Features

* Implement fallback comparison check for interaction evaluations ([6dd5a3f](https://github.com/cds-snc/ai-answers/commit/6dd5a3f680565d1e00b28c9f47605eb63b2af9bc))
* Implement localStorage persistence for filter panel state ([f1999de](https://github.com/cds-snc/ai-answers/commit/f1999deec02bae9e25bedcba5aa12c7d185688d3))


### Bug Fixes

* Correct indentation in loadSettings function and ensure proper loading of provider and logChats settings ([89a6d50](https://github.com/cds-snc/ai-answers/commit/89a6d50e6eadf4ba6e94039cc93c80c84403f69e))
* Ensure EvalPanel displays correctly in review mode ([bc0cb7f](https://github.com/cds-snc/ai-answers/commit/bc0cb7f1df81e26e74b1409ff063f7be01759186))
* Handle missing interactionId and chatId errors in eval-run handler ([7ac868f](https://github.com/cds-snc/ai-answers/commit/7ac868f8bf44c39d788d29dcc96cb3f26bbceca7))


### Code Refactoring

* Remove unused props from EvalPanel, ExpertFeedbackPanel, and PublicFeedbackPanel components ([3a860f6](https://github.com/cds-snc/ai-answers/commit/3a860f6ba78a75620abbe002c43471cfed6de6b6))

## [1.37.4](https://github.com/cds-snc/ai-answers/compare/v1.37.3...v1.37.4) (2025-09-18)


### Bug Fixes

* more-deletions ([c92da91](https://github.com/cds-snc/ai-answers/commit/c92da911e04aa8d3b0ac98f7a61e253762ff1222))
* more-deletions ([c395ae8](https://github.com/cds-snc/ai-answers/commit/c395ae8cc32245fc94f5c335069a9bc41b40abf1))
* news-add-readme ([cfe7dfe](https://github.com/cds-snc/ai-answers/commit/cfe7dfe6f7d91776d8fb149d9697a49f7f239fc1))
* news-add-readme ([9673936](https://github.com/cds-snc/ai-answers/commit/967393662ca33c5b6e7c86f90dbe4591646c4034))
* typos etc ([8df9888](https://github.com/cds-snc/ai-answers/commit/8df9888feecf0210e881a752f62f9beb1f9124d8))

## [1.37.3](https://github.com/cds-snc/ai-answers/compare/v1.37.2...v1.37.3) (2025-09-17)


### Bug Fixes

* providing citation based on question language ([fd512ed](https://github.com/cds-snc/ai-answers/commit/fd512ed4d03b4b7244bb9901532254f1006c3747))
* providing citation based on question language ([bc30223](https://github.com/cds-snc/ai-answers/commit/bc302239c530cdd718c7323102d0c7ef92b01230))

## [1.37.2](https://github.com/cds-snc/ai-answers/compare/v1.37.1...v1.37.2) (2025-09-17)


### Bug Fixes

* prevent-redaction-of-number mentions ([9bad210](https://github.com/cds-snc/ai-answers/commit/9bad210cf8e0c6ce86fc84387a6ea7edb6271e4f))
* prevent-redaction-of-number mentions ([4c341d3](https://github.com/cds-snc/ai-answers/commit/4c341d310ea8b0c0d2a74bdcfcc5b0a366e73340))


### Code Refactoring

* enhance batch processing statistics handling and logging ([c7c0cca](https://github.com/cds-snc/ai-answers/commit/c7c0ccac20d9f30e04d6114ad5b5cc6dcde5e7e9))
* enhance batch processing statistics handling and logging ([6a97ee2](https://github.com/cds-snc/ai-answers/commit/6a97ee2cf0cb98f863694bfeaab68679cc06e335))

## [1.37.1](https://github.com/cds-snc/ai-answers/compare/v1.37.0...v1.37.1) (2025-09-17)


### Code Refactoring

* remove async/await from feedback handling for improved perf… ([132a878](https://github.com/cds-snc/ai-answers/commit/132a878b2cdaeafcb244f12399b9f5e3ee09e817))
* remove async/await from feedback handling for improved performance ([29e734e](https://github.com/cds-snc/ai-answers/commit/29e734e7a0401a76dc1a9ed0771b902e3622c22b))

## [1.37.0](https://github.com/cds-snc/ai-answers/compare/v1.36.0...v1.37.0) (2025-09-15)


### Features

* add debug logging for language path computation and host prefix detection ([4a34188](https://github.com/cds-snc/ai-answers/commit/4a34188f3caa6b332942fd31bcb20c1af2b24e4f))
* add debug logging for language path computation and host prefix… ([e08367d](https://github.com/cds-snc/ai-answers/commit/e08367d224a5345c26bff99dc423945b128041ab))
* add provider options for OpenAI and Azure in settings ([dcf9c71](https://github.com/cds-snc/ai-answers/commit/dcf9c71f25c5a87c621d8d4ac6aed22fa041e3ee))
* add review mode handling to EvalPanel for improved functionality ([983e791](https://github.com/cds-snc/ai-answers/commit/983e79164867baa6f04b2907d0343d730c05d73f))
* enhance feedback panels and localization for improved user experience ([0a08f55](https://github.com/cds-snc/ai-answers/commit/0a08f55be2f6a3a914b8a0d7d299c8c40b540459))
* enhance language path handling and computation for alternate la… ([1af7bdf](https://github.com/cds-snc/ai-answers/commit/1af7bdfb94a2bb86e877117e67a451c9858306af))
* enhance language path handling and computation for alternate language href ([e39e61c](https://github.com/cds-snc/ai-answers/commit/e39e61c62da43dc44891915ddf6c8d0f188e68dc))
* implement expert feedback deletion functionality ([132a154](https://github.com/cds-snc/ai-answers/commit/132a1540abe0dfbb14fec1790a9e1b7c5f7bac6e))
* replace button with GcdsButton for improved UI consistency ([705203b](https://github.com/cds-snc/ai-answers/commit/705203b2d17ee9205a90d9844f65c37bcefda15e))


### Bug Fixes

* news-interac-service-name ([e30c6bb](https://github.com/cds-snc/ai-answers/commit/e30c6bbfa0026f98b538bcf75d97316b400fd366))
* news-interac-service-name ([fbabaf8](https://github.com/cds-snc/ai-answers/commit/fbabaf819dfaf67e4f211739810d3020b891276a))
* update feedback options for improved clarity ([760af41](https://github.com/cds-snc/ai-answers/commit/760af4138416a1734f59eb75dac4ea84cdd07806))


### Miscellaneous Chores

* **deps:** bump axios from 1.11.0 to 1.12.0 ([bceabf4](https://github.com/cds-snc/ai-answers/commit/bceabf44d3b70e7e7ff34f681523edc7b6b415af))

## [1.36.0](https://github.com/cds-snc/ai-answers/compare/v1.35.3...v1.36.0) (2025-09-11)


### Features

* add input tokens to metrics dashboard ([ef29e39](https://github.com/cds-snc/ai-answers/commit/ef29e3998180d716f910bfde802f9f9ed4ded6b9))
* add input tokens to metrics dashboard ([30e1ec9](https://github.com/cds-snc/ai-answers/commit/30e1ec9f2d16fdfb43b23ca54e23cba5584e7840))
* enhance role-based access for ChatOptions component ([47795e4](https://github.com/cds-snc/ai-answers/commit/47795e4b937b718ebd3809d44e30a1056ee5d678))
* enhance role-based access for ChatOptions component ([d252e4a](https://github.com/cds-snc/ai-answers/commit/d252e4ab4d4601cf013d2ad60155c299dfad1fd8))


### Bug Fixes

* include all tokens from context and answer ([475f5df](https://github.com/cds-snc/ai-answers/commit/475f5df305108d80ae246928ab3721f7afb9d9e6))

## [1.35.3](https://github.com/cds-snc/ai-answers/compare/v1.35.2...v1.35.3) (2025-09-11)


### Bug Fixes

* clean up all logging of download plans etc ([799d25e](https://github.com/cds-snc/ai-answers/commit/799d25eaefef606fe926fa1c43aa9abb251f5465))
* refine-checkUrl use comment out pipeline ([74a1162](https://github.com/cds-snc/ai-answers/commit/74a1162b45003fb2bc342c14e554349b74bb382e))
* remove download plan ([1e7987b](https://github.com/cds-snc/ai-answers/commit/1e7987b858a218a7e0346b1eb3d7c59268757e28))
* remove logging ([f063a8d](https://github.com/cds-snc/ai-answers/commit/f063a8dabd71514f0f9775a16bc220608a565ccb))
* remove logging of things that no longer exist ([821fc9c](https://github.com/cds-snc/ai-answers/commit/821fc9c7e8496bc8c6fa5adecb243117516245e5))
* still-faking-download-plan ([b22e71b](https://github.com/cds-snc/ai-answers/commit/b22e71b355b3f5810d93fa82c3c3821c99d972de))

## [1.35.2](https://github.com/cds-snc/ai-answers/compare/v1.35.1...v1.35.2) (2025-09-10)


### Bug Fixes

* eslint ([2213a0c](https://github.com/cds-snc/ai-answers/commit/2213a0ca57bee81114e9d949cfecb2db55ddd61a))
* mrl and download ([0698e31](https://github.com/cds-snc/ai-answers/commit/0698e3183869d8c43f3e2fa683bf3f88c5c5c29e))
* mrl and download ([7441855](https://github.com/cds-snc/ai-answers/commit/7441855a8928e50d9bbdb4eebf00b1c81e45af55))


### Miscellaneous Chores

* **deps:** bump vite from 7.1.3 to 7.1.5 ([7abc3ff](https://github.com/cds-snc/ai-answers/commit/7abc3ff24b0d3c5648ba35f17517d2dc064a8a1b))
* **deps:** bump vite from 7.1.3 to 7.1.5 ([38547e6](https://github.com/cds-snc/ai-answers/commit/38547e6155f644bec828ab94190e6423a4e1bc9c))
* update dependencies and improve package.json ([b530ee9](https://github.com/cds-snc/ai-answers/commit/b530ee9b1dd6bec853bc11395bd7e1fdaced14b2))

## [1.35.1](https://github.com/cds-snc/ai-answers/compare/v1.35.0...v1.35.1) (2025-09-09)


### Bug Fixes

* add-FR-link to docs ([78c1ca6](https://github.com/cds-snc/ai-answers/commit/78c1ca61cecb58daeae7294029ac005c6cc059c3))
* add-FR-link to docs ([2a4b35b](https://github.com/cds-snc/ai-answers/commit/2a4b35b665428e1b8980c4a880d5e8d927245d5e))
* get-downloads-working-again ([8d0dae5](https://github.com/cds-snc/ai-answers/commit/8d0dae524a0fe4374f62f5ecffa8d35b336382f4))
* get-downloads-working-again ([9afaec9](https://github.com/cds-snc/ai-answers/commit/9afaec9c292614744ec22e99e59c941e7f615376))
* increase default max tokens limit in downloadWebPage function ([3e7b10e](https://github.com/cds-snc/ai-answers/commit/3e7b10e38887e59f0d8b4bde27d6a8bc5e510151))
* update log message for Azure OpenAI context agent and improve downloadWebPage tool description ([a1554aa](https://github.com/cds-snc/ai-answers/commit/a1554aaecb3d33019e5f22286310adaa98b14a21))


### Miscellaneous Chores

* clean up AnswerService.js file structure and comments ([c93bc6e](https://github.com/cds-snc/ai-answers/commit/c93bc6e32419acfc9ee4f64f784511e9386e4b45))


### Code Refactoring

* remove userMessagePreview from logging in validation for De… ([f59a69f](https://github.com/cds-snc/ai-answers/commit/f59a69fdd0a7169436a643592b8da22c30e30954))
* remove userMessagePreview from logging in validation for DefaultWorkflow and DefaultWithVector ([7feb96a](https://github.com/cds-snc/ai-answers/commit/7feb96abcc9e061c95d1aa69503187ee7fa1db24))

## [1.35.0](https://github.com/cds-snc/ai-answers/compare/v1.34.1...v1.35.0) (2025-09-08)


### Features

* add chat translation handler and update ChatWorkflowService for translation support ([0136976](https://github.com/cds-snc/ai-answers/commit/0136976163450a93764852f3dfd061554f36249c))
* add helper function to normalize language codes and enhance translation logic ([87f266c](https://github.com/cds-snc/ai-answers/commit/87f266ccf75d8e78eebf07a3b4a31cc4b849c2f9))
* enhance AnswerService and ContextService for improved translation handling and context management ([e1b3321](https://github.com/cds-snc/ai-answers/commit/e1b3321a127a5e0afd97166d380b8e31ae5c914e))
* enhance buildShortCircuitPayload to include detailed citation and context information for improved response handling ([ae859c1](https://github.com/cds-snc/ai-answers/commit/ae859c1119363702fc5938f5b69469a0c320ba3d))
* enhance checkSimilarAnswer to normalize conversation history and improve user message handling ([a0de6dc](https://github.com/cds-snc/ai-answers/commit/a0de6dc037b26336f5b09a26243061297d3fb782))
* enhance logging in DefaultWorkflow and DefaultWithVector for validation, redaction, and translation processes ([680982c](https://github.com/cds-snc/ai-answers/commit/680982c2ea911d0042751551efb527564ab2fc87))
* implement piiStrategy and queryRewriteStrategy for handling PII and query rewriting ([6bfb24b](https://github.com/cds-snc/ai-answers/commit/6bfb24b285ffc4a682274053a1a24b529a9078da))
* implement translation and query rewrite strategies in chat and search handlers ([f4674c2](https://github.com/cds-snc/ai-answers/commit/f4674c28c12402e78080df6b32c0fda5c74fdf68))
* log total response time for short-circuit responses in DefaultWithVector ([5aa3a1f](https://github.com/cds-snc/ai-answers/commit/5aa3a1f1574e905464dd4ad4d5232fee23d7b692))
* refactor DefaultWithVector to streamline context handling and improve short-circuit response logic ([edaac2f](https://github.com/cds-snc/ai-answers/commit/edaac2fdf9ec0899e36f46a578cf4c93f614d843))
* update chat-similar-answer and DefaultWithVector to support pageLanguage and detectedLanguage for improved translation handling ([8b8b6f0](https://github.com/cds-snc/ai-answers/commit/8b8b6f0e6963291a3418f422c88e7448760b157e))


### Bug Fixes

* phone and isc treaty table issues ([a9299a5](https://github.com/cds-snc/ai-answers/commit/a9299a5aa0075eedebe929ea3a98f8d5ecfad414))
* phone and isc treaty table issues ([05e05b5](https://github.com/cds-snc/ai-answers/commit/05e05b5c169c6a514d88eeb7cb9727e46288c636))
* update processRedaction call to include chatId and selectedAI parameters ([61b2155](https://github.com/cds-snc/ai-answers/commit/61b2155eb3b1b6696670eaf14a3de1692ea5a4eb))


### Miscellaneous Chores

* update AgentFactory.js with minor adjustments for consistency ([25dcc58](https://github.com/cds-snc/ai-answers/commit/25dcc5843f3fa4cacd4483d363ef0b9ba0e09d7f))
* update comments for clarity in agenticBase.js ([5692493](https://github.com/cds-snc/ai-answers/commit/56924930a976b32f53004f5adf59d01b83a16f3a))


### Code Refactoring

* clean up unused variables and improve code readability in ChatAppContainer ([3d75d2b](https://github.com/cds-snc/ai-answers/commit/3d75d2be082213ff7eeba7d8194a8f4ce8348ff5))
* update prompts for clarity and consistency in language handling ([4806fb5](https://github.com/cds-snc/ai-answers/commit/4806fb5df2989adfc915ee72b4a5ea4b8debf1e8))

## [1.34.1](https://github.com/cds-snc/ai-answers/compare/v1.34.0...v1.34.1) (2025-09-04)


### Bug Fixes

* ei-phone-number ([d1ebbfe](https://github.com/cds-snc/ai-answers/commit/d1ebbfedcc0c6272642843dc4adae68381301beb))
* EI-phone-number ([6634148](https://github.com/cds-snc/ai-answers/commit/6634148a0b1f2c4ee30f0c19fd1b2fe675f72a01))
* isc-treaties ([588cbc9](https://github.com/cds-snc/ai-answers/commit/588cbc9ffa29fd2b20938b12a7c35a4b5b847f75))
* prompts-add-HC ([70ca1e7](https://github.com/cds-snc/ai-answers/commit/70ca1e774bd8227387b64536945060492fe2933d))
* update-docs-for-pipeline-changes ([66a07cc](https://github.com/cds-snc/ai-answers/commit/66a07ccc8c644421a00bd362b6ca8eb68109792d))

## [1.34.0](https://github.com/cds-snc/ai-answers/compare/v1.33.0...v1.34.0) (2025-09-04)


### Features

* add tests for chat deletion and partner/admin middleware; refactor delete chat endpoint ([ade6b76](https://github.com/cds-snc/ai-answers/commit/ade6b7695e5eb83cb38fff1cde090abe00d384de))
* implement delete chat endpoint with authentication and error handling ([5823375](https://github.com/cds-snc/ai-answers/commit/5823375c58ac539203d58da9e8c054a52ecba207))
* implement user logout functionality and enhance token management ([eae0b15](https://github.com/cds-snc/ai-answers/commit/eae0b150b9a21122b5372115c71227076f1152d6))
* implement user logout functionality and enhance token management ([491b5b7](https://github.com/cds-snc/ai-answers/commit/491b5b7cd1ac1db68eac51e88b8479cd2fc6c7ff))


### Bug Fixes

* clarify-PI-redaction-rules ([15853c8](https://github.com/cds-snc/ai-answers/commit/15853c89a0143f3054feb49a9f4e3998c3d939c7))
* clarify-PI-redaction-rules ([9099289](https://github.com/cds-snc/ai-answers/commit/90992899228cdf4e733707052da6f3153a4cd536))
* documentation-use-PI ([1bbbe51](https://github.com/cds-snc/ai-answers/commit/1bbbe51b3afc4a5ef7b924cb80c2885bcf6c27aa))
* phone numbers formatted only ([cb9392d](https://github.com/cds-snc/ai-answers/commit/cb9392d551ccf472faa60168dbabbe15c4fd0a47))
* phone-redaction-french-docs ([a810758](https://github.com/cds-snc/ai-answers/commit/a8107581fc5761d0ffe9e227b001f6e88015949c))


### Code Refactoring

* lint and bug fix for partner delete expert eval ([b00a251](https://github.com/cds-snc/ai-answers/commit/b00a2518dab15927fc3f3b934f161067c3fd3467))
* lint and bug fix for partner delete expert eval ([9c44e69](https://github.com/cds-snc/ai-answers/commit/9c44e696690cbb758def413ca68c5b9fb2255d78))
* remove unused imports and update ChatWorkflowService import syntax ([2847ae2](https://github.com/cds-snc/ai-answers/commit/2847ae21df6fbe49ddf6f991a22beb38dc886006))

## [1.33.0](https://github.com/cds-snc/ai-answers/compare/v1.32.0...v1.33.0) (2025-09-01)


### Features

* add adobe analytics to index ([6ab9391](https://github.com/cds-snc/ai-answers/commit/6ab93915966496d31a934a5c47e5076a904cf047))
* implement PII check endpoint and integrate PII detection in workflows ([73929d6](https://github.com/cds-snc/ai-answers/commit/73929d685f4413ce50d4ea6fb487830f66330a11))


### Bug Fixes

* redaction-catching-form-numbers ([897a715](https://github.com/cds-snc/ai-answers/commit/897a715218b86975d32df837040c32aa2530a77c))
* remove number redaction ([4cf4d4d](https://github.com/cds-snc/ai-answers/commit/4cf4d4d93abb74fd6e2ed2b571390b91872e9957))
* remove-country-as-PII ([52dbf6a](https://github.com/cds-snc/ai-answers/commit/52dbf6a0bb91b20b3bec956d19a0d8db5ed67d29))
* remove-country-as-PII - revise prompt to not catch other information that is not personally identifying ([009b897](https://github.com/cds-snc/ai-answers/commit/009b897ecc88f7cd765d5b3dffa719e9219a3317))


### Code Refactoring

* update batch handling to use _id instead of batchId for con… ([a32c202](https://github.com/cds-snc/ai-answers/commit/a32c202825bee5877371020058224c8fa630ca6e))
* update batch handling to use _id instead of batchId for consistency ([d6fe2a2](https://github.com/cds-snc/ai-answers/commit/d6fe2a2e4a3be47adfeae355bae2121d2b32c8e4))

## [1.32.0](https://github.com/cds-snc/ai-answers/compare/v1.31.0...v1.32.0) (2025-08-28)


### Features

* add workflow handling to batch processing and UI components ([1932c38](https://github.com/cds-snc/ai-answers/commit/1932c38f952f296d675e3ce0ad62e8306658a2de))
* add workflow handling to batch processing and UI components ([cd1719a](https://github.com/cds-snc/ai-answers/commit/cd1719ac78d35f0e0bd6c426ed0ee8b68ec16440))
* increase default concurrency for batch processing to improve performance ([b5dcfbd](https://github.com/cds-snc/ai-answers/commit/b5dcfbdf3cc7dccf394f924bec6da7c4705c28d3))

## [1.31.0](https://github.com/cds-snc/ai-answers/compare/v1.30.0...v1.31.0) (2025-08-27)


### Features

* enhance PII detection and redaction process in search agent workflow ([28b109a](https://github.com/cds-snc/ai-answers/commit/28b109a2301ab35d58cbaf8f33a0aacf9942bcd8))
* enhance search and workflow services with PII handling and status update improvements ([b2857a2](https://github.com/cds-snc/ai-answers/commit/b2857a2cd01904e34e197ed7103d6901bbb9fd44))
* implement query and PII handling agent with associated prompt a… ([3ffabfc](https://github.com/cds-snc/ai-answers/commit/3ffabfc5705514f5a09495fb6a117f7534a68cf1))
* implement query and PII handling agent with associated prompt and service integration ([225133d](https://github.com/cds-snc/ai-answers/commit/225133d2dacb5d1ba88e90ab5134728fad4b3c58))


### Bug Fixes

* abbreviation canada post ([e60e371](https://github.com/cds-snc/ai-answers/commit/e60e371a4ce64217bad53b8839a333790604bd46))
* downloadWebPage ([219cb13](https://github.com/cds-snc/ai-answers/commit/219cb1374570aafc2bbf5f87d1d95090c49bc18e))
* downloadWebPage ([a4d01f4](https://github.com/cds-snc/ai-answers/commit/a4d01f495e7f1cae0e270b157cfc9e3dfc82f85b))
* is_GC for canada post question ([daf33b3](https://github.com/cds-snc/ai-answers/commit/daf33b325d92eec61055fc6f5e2a7879254ef8d0))
* reduce length of outputs for downloads ([5877fbd](https://github.com/cds-snc/ai-answers/commit/5877fbd7d1a8e0ea73436a04780c9a13402a3964))


### Miscellaneous Chores

* update search agent prompt file for consistency and clarity ([6dbe07d](https://github.com/cds-snc/ai-answers/commit/6dbe07ddbdc52e81291985e0ca236a67a7f2a720))

## [1.30.0](https://github.com/cds-snc/ai-answers/compare/v1.29.9...v1.30.0) (2025-08-26)


### Features

* add 'Back to Admin' button in admin dashboard for better navigation ([4a4c6e6](https://github.com/cds-snc/ai-answers/commit/4a4c6e630cbb43b4f01cc6bd677cb62e96f7134a))
* add onBatchSaved callback to BatchUpload for immediate list refresh ([85093a4](https://github.com/cds-snc/ai-answers/commit/85093a42108bb05d973a263f5a6ea7c1c8a0bea7))
* add processing state and user feedback during batch upload ([68b7ddb](https://github.com/cds-snc/ai-answers/commit/68b7ddb9a00fbc90530d3c488ae0f25456f02058))
* enhance action buttons in BatchList with delete functionality and improved layout ([7914474](https://github.com/cds-snc/ai-answers/commit/7914474d4eb82876bece22c11c3f6775121fa120))
* fix message ([142d7a9](https://github.com/cds-snc/ai-answers/commit/142d7a918789889b682b3f80f6ba6e7a74cebf02))
* fix message ([544e5fa](https://github.com/cds-snc/ai-answers/commit/544e5fa21bb7bdc188c7e5990aae2e65c7eac826))
* implement batch deletion handler with related item and chat cleanup ([dcd0e18](https://github.com/cds-snc/ai-answers/commit/dcd0e186d66b333a5b57749d810e86d884974420))
* implement batch processing API with upsert and retrieval functionalities ([437539b](https://github.com/cds-snc/ai-answers/commit/437539bcc1c5bc9c24ce28c28afc7a0b1135fe76))


### Bug Fixes

* correct feedback messages for clarity and consistency in English and French locales ([13da36e](https://github.com/cds-snc/ai-answers/commit/13da36e873c949a9de296ff5b0c37845f75d3f09))
* enhance CSV requirements descriptions for clarity in English and French locales ([72fc607](https://github.com/cds-snc/ai-answers/commit/72fc607eecee0c11586218db32bd83a8a654e95c))


### Miscellaneous Chores

* **deps:** bump form-data from 4.0.1 to 4.0.4 in /server ([0b72e42](https://github.com/cds-snc/ai-answers/commit/0b72e4202a53cf82fbe6bbe0801beaeec39e9c4c))


### Code Refactoring

* add batchId support to chat logs handler for filtering by batch ([b9c3ab2](https://github.com/cds-snc/ai-answers/commit/b9c3ab23a364a8b222a3049dfd43cb12d3aaab35))
* add BatchItem model to table counts handler ([8375275](https://github.com/cds-snc/ai-answers/commit/83752758619c99d687fb9d641396b26e799016f7))
* clean up package.json dependencies formatting ([0f38451](https://github.com/cds-snc/ai-answers/commit/0f384517819fad38ceac8fb9516dd723be93da4b))
* clean up package.json dependencies formatting ([62ffc29](https://github.com/cds-snc/ai-answers/commit/62ffc29b074c37262e3d1b56303d745b2124a373))
* enhance CSV processing to retain only necessary fields and update URL handling ([1736536](https://github.com/cds-snc/ai-answers/commit/1736536360a620cefeb5833f3b01bb6a7cfd021b))
* implement delete all batches functionality with confirmation dialog ([693605d](https://github.com/cds-snc/ai-answers/commit/693605ddab1e7e37f14de23f92eea7740fe81bf1))
* remove batch processing methods from AnswerService and ContextService ([bff27d5](https://github.com/cds-snc/ai-answers/commit/bff27d5f1f4f65c0259bd1cb5677d5a22ae623c9))
* remove batch processing methods from DataStoreService ([85112cf](https://github.com/cds-snc/ai-answers/commit/85112cf4c7098e2f9861955fc3bc6ad1003c1efe))
* remove ChatPipelineService and update documentation for deployment and service usage ([a473710](https://github.com/cds-snc/ai-answers/commit/a473710c49615175da7b46adaa0c5f6ab4a48ce2))
* remove deprecated Anthropics batch processing endpoints ([1c3dcbe](https://github.com/cds-snc/ai-answers/commit/1c3dcbef2434e43f1f7d14e6df924a41a137cf47))
* remove deprecated Azure and OpenAI batch handling endpoints ([7f6db1f](https://github.com/cds-snc/ai-answers/commit/7f6db1fc7b774fdf064d58bf0207e20aa53bc660))
* remove exportBatchResults method to streamline export functionality ([12e3211](https://github.com/cds-snc/ai-answers/commit/12e32116867e85e156a88c76e4bf4e5e97ad181a))
* reorganize batch API endpoints and update localization strings for clarity ([3c585ce](https://github.com/cds-snc/ai-answers/commit/3c585ce5f2b3aaf6c073b5ddf4bb99130d5b8bb5))
* replace ChatPipelineService with ChatWorkflowService and add DefaultWorkflow implementation ([45d9963](https://github.com/cds-snc/ai-answers/commit/45d99635323f6c2260cb7fc84e3313c4c8dad56c))
* update AI service label to Azure OpenAI in English and French locales ([152c0ba](https://github.com/cds-snc/ai-answers/commit/152c0baa3a5d57a96623ae4e496ac582fd361d9d))
* update Batch schema to change default status and remove batchId field ([8c92b2a](https://github.com/cds-snc/ai-answers/commit/8c92b2acf87c774fffcfc802e377f0c28dc05092))
* update Batch schema to set default status and add BatchItem model ([93f2b36](https://github.com/cds-snc/ai-answers/commit/93f2b36c9ebcd9a1edf868f983d093c262511bf0))
* update CSV input fields and add delete option in English and French locales ([ab504e5](https://github.com/cds-snc/ai-answers/commit/ab504e5bb063fc07c39c55644bee102b27a8ce49))

## [1.29.9](https://github.com/cds-snc/ai-answers/compare/v1.29.8...v1.29.9) (2025-08-15)


### Bug Fixes

* initialize VectorService in worker to ensure proper functionality ([e6ca535](https://github.com/cds-snc/ai-answers/commit/e6ca53534f3c3d419e115a8b2da23a840da772bf))
* initialize VectorService in worker to ensure proper functionality ([ef96f96](https://github.com/cds-snc/ai-answers/commit/ef96f9622ae4c5b2e1bbd5297b96a51f7f711eb3))

## [1.29.8](https://github.com/cds-snc/ai-answers/compare/v1.29.7...v1.29.8) (2025-08-15)


### Bug Fixes

* add Vitest debugging configuration and implement tests for URL v… ([e679bc6](https://github.com/cds-snc/ai-answers/commit/e679bc6d46e791b5df44f4bcf19550412a54b164))
* remove unused deploymentMode variable from evaluation processing ([18ed519](https://github.com/cds-snc/ai-answers/commit/18ed51991f8a453ccffed9e732329b99dbc6b9d3))

## [1.29.7](https://github.com/cds-snc/ai-answers/compare/v1.29.6...v1.29.7) (2025-08-15)


### Bug Fixes

* update Fargate CPU allocation for production environment ([a948624](https://github.com/cds-snc/ai-answers/commit/a948624b984d8f017aadb65d74e21a5a10ec73e3))
* update Fargate CPU allocation for production environment ([8a27b1a](https://github.com/cds-snc/ai-answers/commit/8a27b1ab43508988d3a2cb7a62a0f97dc68fd666))

## [1.29.6](https://github.com/cds-snc/ai-answers/compare/v1.29.5...v1.29.6) (2025-08-14)


### Bug Fixes

* add comment to selectedAI state initialization for clarity ([a2d6dca](https://github.com/cds-snc/ai-answers/commit/a2d6dcaeabd128530c321bb190a614fa982b0cec))
* add ForceRefresh tag to load balancer resources for consistency ([e8a8ea2](https://github.com/cds-snc/ai-answers/commit/e8a8ea25309564fb73d054bfb44f374b7f7f898c))
* add loading state management to prevent multiple announcements ([43b2c20](https://github.com/cds-snc/ai-answers/commit/43b2c207e2042fa869fe50ac7c6bf9c8da1a41e6))
* add loading state management to prevent multiple announcements ([d2d5939](https://github.com/cds-snc/ai-answers/commit/d2d5939797e84abb0fb134225a59ab4440b65333))
* align formatting of CostCentre tag in load balancer resources ([48a70d3](https://github.com/cds-snc/ai-answers/commit/48a70d353b505fe0202c277380079f1e82e2a918))

## [1.29.5](https://github.com/cds-snc/ai-answers/compare/v1.29.4...v1.29.5) (2025-08-14)


### Bug Fixes

* add missing tags to the HTTPS listener rule for consistency ([0a1116c](https://github.com/cds-snc/ai-answers/commit/0a1116c0858f8769583ef0f88b76220f623aba87))
* always include alternate domain in SANs and adjust listener rule for all environments ([12f9804](https://github.com/cds-snc/ai-answers/commit/12f980428c8a0e6b73f550abee5561bde4108c2f))
* conditionally include alternate domain in SANs and listener rule for production ([e639ea1](https://github.com/cds-snc/ai-answers/commit/e639ea18247ef67e923050c57a3ec4b77b59aa59))
* enhance load balancer configuration for alternate domain support ([6813bf6](https://github.com/cds-snc/ai-answers/commit/6813bf67bb62dcf3b40b81bbee6922a710a351c7))
* enhance load balancer configuration for alternate domain support ([f349108](https://github.com/cds-snc/ai-answers/commit/f3491085eb775a535e5a23a2d72a4ecdf7b70cba))
* increase evalBatchProcessingDuration to 30 seconds and set evalConcurrency to 3 ([fd7bf1b](https://github.com/cds-snc/ai-answers/commit/fd7bf1b7ed02f597e4d1a9c3559cf66bdd8df79e))
* refactor evaluation interaction handling to conditionally initialize worker pool based on deployment mode ([ba7e41f](https://github.com/cds-snc/ai-answers/commit/ba7e41fd8121c129638c23765a870e98b79ac859))
* remove deprecated variables and clean up inputs.tf for clarity ([9e28f4e](https://github.com/cds-snc/ai-answers/commit/9e28f4eb6eb6330c26b04e937c0d2f9e626b9f82))
* resolve new zone vs primary ([996897b](https://github.com/cds-snc/ai-answers/commit/996897bd6e8cf71cabf3ced0f8fadf031aabbf50))
* resolve new zone vs primary ([b738d3c](https://github.com/cds-snc/ai-answers/commit/b738d3c81e953bc6f4c23c4de77140a5a1a2fa88))
* standardize formatting in alternate domain A record for clarity ([fb60035](https://github.com/cds-snc/ai-answers/commit/fb600352c44cf708774ac8925b0e8caa34d1d48e))
* standardize formatting of tags in HTTPS listener rule for consistency ([8e228fa](https://github.com/cds-snc/ai-answers/commit/8e228fa6d2844d566854aedcdc9ac497d49379be))
* standardize variable descriptions in inputs.tf for clarity ([b111e28](https://github.com/cds-snc/ai-answers/commit/b111e28eff3f0e77c635b7a1daf3f856ff31afe1))
* update Fargate resource limits for production environment and paralellizer eval system ([1496a63](https://github.com/cds-snc/ai-answers/commit/1496a63406f9700c6ed3c13db15a389b6e7eb1c8))

## [1.29.4](https://github.com/cds-snc/ai-answers/compare/v1.29.3...v1.29.4) (2025-08-14)


### Bug Fixes

* refactor tags to use merge function for consistency across resources ([fc57da6](https://github.com/cds-snc/ai-answers/commit/fc57da6ec67eb2041ae89feb3557a84c94418a98))
* remove unused environment and tagging variables from inputs.tf ([1521237](https://github.com/cds-snc/ai-answers/commit/1521237b913cfdfcc029c1f632623f1116207867))
* update AI selection to OpenAI and add optional French zone ID for Route53 configurations ([ada50d1](https://github.com/cds-snc/ai-answers/commit/ada50d1ddf241de5cb0083e1f78f31cbedc16f43))
* update french_zone_id assignment to use local variable for consi… ([1ddf34b](https://github.com/cds-snc/ai-answers/commit/1ddf34b75a1dd971a08d5a595e7547d0ddea55f2))
* update french_zone_id assignment to use local variable for consistency ([d7a3d4a](https://github.com/cds-snc/ai-answers/commit/d7a3d4a033c5cc1dabdd4c983245f7c3f490e875))
* update Route53 configurations for reponses-ia zone and adjust AC… ([cfd9f22](https://github.com/cds-snc/ai-answers/commit/cfd9f2259a5604693c5cac7d546113d694fa9ef7))
* update Route53 configurations for reponses-ia zone and adjust ACM certificate validation ([21144f0](https://github.com/cds-snc/ai-answers/commit/21144f002c22c65f4fe7d65b9ecb7b34f30e9e9a))
* update Route53 zone ID logic for certificate validation ([7cd7f4d](https://github.com/cds-snc/ai-answers/commit/7cd7f4d7e63b0a3f5017ddf9baa0006dd6fddd89))

## [1.29.3](https://github.com/cds-snc/ai-answers/compare/v1.29.2...v1.29.3) (2025-08-13)


### Bug Fixes

* add CNAME record for reponses-ia in Route53 configuration ([8dd9256](https://github.com/cds-snc/ai-answers/commit/8dd92564a75ec8d6743d8634272dc9bb9b9eb08d))
* delete-unused-files ([4fb1477](https://github.com/cds-snc/ai-answers/commit/4fb14772f7ec064377281a3e1d0bae2aa2fb3982))
* delete-unused-files ([fe9ceae](https://github.com/cds-snc/ai-answers/commit/fe9ceae3a7669c916765704c76cb65890ad4654d))
* remove unused Route53 zone data and clean up ACM certificate resource ([81951f3](https://github.com/cds-snc/ai-answers/commit/81951f3ba8d24d2dba91b72da62dde46c6a43cf1))
* update Route53 record to use selected zone data for certificate … ([9128e56](https://github.com/cds-snc/ai-answers/commit/9128e5628c25f32238f1596e2053b3072d1941ec))
* update Route53 record to use selected zone data for certificate validation ([c44c6d4](https://github.com/cds-snc/ai-answers/commit/c44c6d41c21e16e08947a6723b31c032f21a4b3d))

## [1.29.2](https://github.com/cds-snc/ai-answers/compare/v1.29.1...v1.29.2) (2025-08-13)


### Bug Fixes

* add force_apply tag to ACM certificate resource ([c05db4c](https://github.com/cds-snc/ai-answers/commit/c05db4c3dccf98ee17b85914c88c128c74a34028))
* add force_apply tag to ACM certificate resource ([379fabd](https://github.com/cds-snc/ai-answers/commit/379fabd74cfcc4d486234f139347bdf08da1c65e))
* add san input to the root configuration ([495b9a4](https://github.com/cds-snc/ai-answers/commit/495b9a4507a83e8315c9c5ce348f25b618ab86a0))
* adjust formatting of CostCentre tag in ACM certificate resource ([3b2a322](https://github.com/cds-snc/ai-answers/commit/3b2a3223eb5e1766e41ce6fce7bc20e38d44b840))

## [1.29.1](https://github.com/cds-snc/ai-answers/compare/v1.29.0...v1.29.1) (2025-08-13)


### Bug Fixes

* remove incorrect dependency 'moongoose' from package.json and package-lock.json ([0b0938e](https://github.com/cds-snc/ai-answers/commit/0b0938eb22239bce94a06444a8115f7b399d7872))


### Miscellaneous Chores

* update dependencies and add new packages ([1704b19](https://github.com/cds-snc/ai-answers/commit/1704b193b7c372b5d7073818aef030a3f0eaabe9))
* update dependencies and add new packages ([b494432](https://github.com/cds-snc/ai-answers/commit/b494432eaff51f36532df5432d228fd69550dff2))

## [1.29.0](https://github.com/cds-snc/ai-answers/compare/v1.28.0...v1.29.0) (2025-08-13)


### Features

* container fix ([bbefdd2](https://github.com/cds-snc/ai-answers/commit/bbefdd2295be9bcea384bb84c8d4afe9249c01a8))


### Bug Fixes

* ensure citation score defaults to 25 when not provided ([468a7c9](https://github.com/cds-snc/ai-answers/commit/468a7c9c3dfd0c54bc1a7adabe09b25e0b9c4a16))
* ensure citation score defaults to 25 when not provided ([9cd6b16](https://github.com/cds-snc/ai-answers/commit/9cd6b168c56d32cdc1f3713972a26b9152368985))


### Code Refactoring

* remove unused auth expiration checker setup ([abe08aa](https://github.com/cds-snc/ai-answers/commit/abe08aacdf7836fe7ce817432abe0b17d3b820ec))

## [1.28.0](https://github.com/cds-snc/ai-answers/compare/v1.27.1...v1.28.0) (2025-08-12)


### Features

* add citation match traceability fields to evaluation schema and worker ([4f79c55](https://github.com/cds-snc/ai-answers/commit/4f79c559fc2bb131812209bc4ca85229affcf08d))
* add debug logging for similarity calculations in sentence and QA search methods ([c95a653](https://github.com/cds-snc/ai-answers/commit/c95a6534e6b40506762339a878dfcaf110e71dcc))
* add debug logging for sorted similarity lists in search methods of DocDBVectorService ([832d120](https://github.com/cds-snc/ai-answers/commit/832d120fe8306e91af0c5d664004c2dc165fc9e0))
* add debug logging to getStats method in DocDBVectorService ([05298dd](https://github.com/cds-snc/ai-answers/commit/05298ddd3c9d51a64979db20e478555133c61709))
* add detailed statistics retrieval in DocDBVectorService ([743dda0](https://github.com/cds-snc/ai-answers/commit/743dda0f972ec02f1634a626fa20d75754155295))
* add expert and public feedback persistence handlers and components - persist expert email on feedback, and add security measures between the two ([237cfd5](https://github.com/cds-snc/ai-answers/commit/237cfd5bc9bd1084e0858ceebfd9b1ea08ca5e77))
* add logging chats to database setting and update logging behavior ([bb10292](https://github.com/cds-snc/ai-answers/commit/bb10292fe989fe4b9b4f9303543a2155a7ac0f92))
* add logging chats to database setting and update logging behavior ([42ece72](https://github.com/cds-snc/ai-answers/commit/42ece722393d61fed0acbdc5d948560d42018e75))
* add partner dashboard titles and menu to French localization ([f54f9d2](https://github.com/cds-snc/ai-answers/commit/f54f9d22f6e63b524a372260645a2d6108800394))
* add support for secondary hostname in ALB listener rules for pr… ([2962701](https://github.com/cds-snc/ai-answers/commit/2962701bc3ffe42fdc9b145c7f24a79d9f4857ec))
* add support for secondary hostname in ALB listener rules for production ([80ab584](https://github.com/cds-snc/ai-answers/commit/80ab584d52b01697878976f9b5ff47c8d01b5bca))
* enhance AdminPage and MetricsPage with role-based content and routing ([9dd4e54](https://github.com/cds-snc/ai-answers/commit/9dd4e54f6691d32585b27e749e597cc5df871fb8))
* enhance DocDBVectorService to include expert feedback in search results and improve similarity scoring ([a1dc33b](https://github.com/cds-snc/ai-answers/commit/a1dc33b117da1f325f41115b58f41d1163f9d37c))
* Enhance Embedding and Vector Services with Sentence Embeddings ([e4f4cbb](https://github.com/cds-snc/ai-answers/commit/e4f4cbb29f74df79ae2039dccb52a92c77c5514c))
* enhance findSimilarEmbeddingsWithFeedback and createEvaluation with expert feedback logging and similarity thresholding ([0c6b394](https://github.com/cds-snc/ai-answers/commit/0c6b394b5427c1fc13eb51bd7255475a863c1774))
* enhance IMVectorService with expert feedback filtering and search thresholding ([48847ab](https://github.com/cds-snc/ai-answers/commit/48847ab4a5df7a6debe161531637144b27fcbd4e))
* implement findSimilarChats method for enhanced chat similarity search ([ff6e436](https://github.com/cds-snc/ai-answers/commit/ff6e43694e6256b91a66a9d5476da89001aa284c))
* implement settings handler and public settings retrieval ([d78be0f](https://github.com/cds-snc/ai-answers/commit/d78be0fb6354df078abcea691b0b07f638b5bc5f))
* implement settings handler and public settings retrieval ([152020f](https://github.com/cds-snc/ai-answers/commit/152020ffdc4afd47b12209db2f92216a89e1b7f5))
* log context agent call with message payload ([e0ed6e8](https://github.com/cds-snc/ai-answers/commit/e0ed6e821d6b2b71be75512c01a0e8ee20226494))
* log context agent call with message payload ([51bdedd](https://github.com/cds-snc/ai-answers/commit/51bdeddf3a85d586ab0c3ce3692989498a7c2a8e))
* log embedding dimensions upon successful creation ([8a61bf1](https://github.com/cds-snc/ai-answers/commit/8a61bf17364dc5ad469cd4ca21a7143967560551))
* save evaluation record after creation in createEvaluation function ([2141616](https://github.com/cds-snc/ai-answers/commit/2141616425049769ef9499e554b704888005aed9))
* save evaluation record after creation in createEvaluation function ([fa65b76](https://github.com/cds-snc/ai-answers/commit/fa65b76b400486cf4f8a4719747215f3acc716d2))
* update protected routes to allow partner access for admin-related pages ([d2c4528](https://github.com/cds-snc/ai-answers/commit/d2c45280031c70e37d4dd10cfa8f07fe4c7bb5b2))


### Bug Fixes

* change preCheck default to false and update vector validation queries ([c2cff84](https://github.com/cds-snc/ai-answers/commit/c2cff84bc7536dc7f5fa1864a046490744a57b81))
* change preCheck default to true in DocDBVectorService constructor ([6aabca1](https://github.com/cds-snc/ai-answers/commit/6aabca134867874fe5d1601ac5e629b9f459fe9b))
* improve logging format for agent search completion in ContextSer… ([b667650](https://github.com/cds-snc/ai-answers/commit/b667650593df458477d20f49875a35b6b9b61ed7))
* improve logging format for agent search completion in ContextService ([d0dd8dd](https://github.com/cds-snc/ai-answers/commit/d0dd8dd76c7ed1648ec8618a4fe739b749424fab))
* pass referring url for context of search query ([21a02d9](https://github.com/cds-snc/ai-answers/commit/21a02d97329dfe9a48ad8562a56fb75907a40041))
* remove admin middleware from chat handler and public evaluation list ([4b10e8f](https://github.com/cds-snc/ai-answers/commit/4b10e8f831ad8f233d068f64dc3b705fe57896a0))
* remove admin middleware from chat logs handler ([c62949c](https://github.com/cds-snc/ai-answers/commit/c62949cb996ed8f686e1a4d84dd3db20b738ecc8))
* remove immigration expando ([d0ff03f](https://github.com/cds-snc/ai-answers/commit/d0ff03f5a08543ade16b9689a359da567b30a786))
* remove immigration expando ([4d93f32](https://github.com/cds-snc/ai-answers/commit/4d93f320b3553ee89a69be4ba67ab11e1278822b))
* restrict roles in RoleBasedContent to 'admin' only ([0f73fdd](https://github.com/cds-snc/ai-answers/commit/0f73fdd7b81a73d2b917a72bb9c6cc4affc94e4b))
* simplify getDefaultRouteForRole logic for admin and partner roles ([c2e1c77](https://github.com/cds-snc/ai-answers/commit/c2e1c77da488db0e5c90a533ad61a109a1382b3c))
* update Azure OpenAI API version to 2024-02-01 ([2842c63](https://github.com/cds-snc/ai-answers/commit/2842c638aea975f6c4469230fada3cee86f2905b))
* update dimensions for text-embedding models to 2000 ([80ca2fb](https://github.com/cds-snc/ai-answers/commit/80ca2fbcc9b08ae6d4202c153b63edb6465a9cb8))
* update gitignore ([c0eb5a2](https://github.com/cds-snc/ai-answers/commit/c0eb5a27b546105d02a5bfddb63ae675629bdbb2))
* update gitignore ([069dd4c](https://github.com/cds-snc/ai-answers/commit/069dd4c6189d7864c616061ba3caf1c4c51047b6))
* update model configurations for createSearchAgent and improve logging in ContextService ([42bf9f5](https://github.com/cds-snc/ai-answers/commit/42bf9f5e1be04037ee83f99378f9dec91469029a))
* used CDS context when CRA was mentioned ([e14b636](https://github.com/cds-snc/ai-answers/commit/e14b6368a18a6c7d3578341dd233f51f18bde298))
* used CDS context when CRA was mentioned ([b56fc98](https://github.com/cds-snc/ai-answers/commit/b56fc988e05d7350944dcbf7f3d4ce4a5b34e322))


### Code Refactoring

* enhance embedding handling and improve service structure ([b2217d2](https://github.com/cds-snc/ai-answers/commit/b2217d25ee53bfa48b7a77c637022a19904a63cc))
* enhance logging and improve filterQuery default in DocDBVectorService constructor ([313266c](https://github.com/cds-snc/ai-answers/commit/313266c785e6a4672c417746c9419fe0f77399c5))
* enhance precheck logic for vector types and dimensions in DocDBVectorService ([338c992](https://github.com/cds-snc/ai-answers/commit/338c9921b16b3c608f739448d80c769c8452acba))
* improve error handling and response structure in vectorStatsHandler ([f8608ce](https://github.com/cds-snc/ai-answers/commit/f8608cecad13a65b68770079b0fd5b3c3e8e5c56))
* optimize deleteEvaluations method to handle time filters and autoEval interactions ([3aa6a4e](https://github.com/cds-snc/ai-answers/commit/3aa6a4e24996da77ab147509c6576fc98a70af52))
* optimize interaction logging and evaluation process based on deployment mode ([57258a5](https://github.com/cds-snc/ai-answers/commit/57258a522137391cbefaf3e94a3ed3a38eadf7f4))
* remove filterQuery parameter from constructor and update base query to use interaction IDs with expert feedback ([67c85d0](https://github.com/cds-snc/ai-answers/commit/67c85d0d715f63e7431866f3091454a8a37a8e2f))
* remove filterQuery parameter from constructor and update initialization logic to use interaction IDs ([d3ef832](https://github.com/cds-snc/ai-answers/commit/d3ef8328d73995253fb34fa5e5e051340a28f701))
* remove legacy sentenceEmbeddings field from embedding schema ([8e46aae](https://github.com/cds-snc/ai-answers/commit/8e46aaed823bf6e9d874e25baef08fe1c19c8284))
* remove unused filterQuery parameter from constructor ([d00e793](https://github.com/cds-snc/ai-answers/commit/d00e79330c3c8782d53e704ad10a3abfe0f2a359))
* rename DocDBVectorService to IMVectorService and enhance embedding handling ([29716df](https://github.com/cds-snc/ai-answers/commit/29716dfbfaad43495a8c00b9e499ed98571067de))
* rename IMVectorService to DocDBVectorService and enhance embedding handling ([136b5e5](https://github.com/cds-snc/ai-answers/commit/136b5e5b341852f86f3082b5669679c9d2ae86d9))
* simplify search method by extracting sentence and QA search logic into separate functions ([7e596fd](https://github.com/cds-snc/ai-answers/commit/7e596fdc75a1c0b287b8be0df308e2fc35580a1c))
* streamline search methods with enhanced logging and move stats calculations to getStats() ([62bb252](https://github.com/cds-snc/ai-answers/commit/62bb252285590c6b70e2810d666d6bb4ac140648))
* streamline vector index creation and enhance search method ([f227bb4](https://github.com/cds-snc/ai-answers/commit/f227bb4cfe94fac50e8a6888472e2cb2b04673f6))

## [1.27.1](https://github.com/cds-snc/ai-answers/compare/v1.27.0...v1.27.1) (2025-08-07)


### Bug Fixes

* add autoEval lookup and expertFeedback population to chat logs retrieval ([9643954](https://github.com/cds-snc/ai-answers/commit/9643954c3adff55f3c61e4381d47361917ee2b22))
* enhance chat log retrieval by adding answer and citation lookups ([8eadad0](https://github.com/cds-snc/ai-answers/commit/8eadad0ce7966be37376cf77992546a8f25bbf6a))
* enhance date parsing and validation in FilterPanel component ([b8cac8f](https://github.com/cds-snc/ai-answers/commit/b8cac8f5aec7a63f0f0e25f28036cd55b259ffec))

## [1.27.0](https://github.com/cds-snc/ai-answers/compare/v1.26.3...v1.27.0) (2025-08-07)


### Features

* branch previews ([66cf791](https://github.com/cds-snc/ai-answers/commit/66cf7913e87cd0ababc025b2a05617977dff8790))
* delete after 14 days instead of 21 ([760a6a4](https://github.com/cds-snc/ai-answers/commit/760a6a494d84a8309ef755f3a1b8fb6bf3ae0442))
* delete previous comments for review environment URL ([2830b9d](https://github.com/cds-snc/ai-answers/commit/2830b9db4b38773283f8f8b451c236653792ff06))
* remove renovate PR exclusion for cleanup workflow ([e079099](https://github.com/cds-snc/ai-answers/commit/e079099f801e9194c83072df52fd92114ccce5a9))


### Bug Fixes

* add retry mechanism to prevent Lambda deployment race condition ([5b09c44](https://github.com/cds-snc/ai-answers/commit/5b09c448570d0470d97be33f976c140a57377fa0))
* add retry mechanism to prevent Lambda deployment race condition ([f16f74f](https://github.com/cds-snc/ai-answers/commit/f16f74f0c3c237d4382f8c5017155b3a9c865cb7))
* critical fix leaked secrets from script. ([b6e5b93](https://github.com/cds-snc/ai-answers/commit/b6e5b93cb4c76107197d702e3725827c9ed485a4))
* delete since we want pr review envs for everything. ([d3d71dc](https://github.com/cds-snc/ai-answers/commit/d3d71dc99e3237384a8785610816bdee7fd515d7))
* dont leak secrets. ([9aaccb7](https://github.com/cds-snc/ai-answers/commit/9aaccb7eb99f85f95fe5363e64c9a1134a5915d3))
* remove error output var and call command directly. ([9ca7373](https://github.com/cds-snc/ai-answers/commit/9ca737398ff57217b18c06a887e49d25ecc4145b))
* remove step since the IAM role should always exist ([3c269cb](https://github.com/cds-snc/ai-answers/commit/3c269cb56ee9df96b42bf1a5a5d0510b6f5557a2))
* remove to prevent accidental secret disclosure in env vars. ([85a4f0d](https://github.com/cds-snc/ai-answers/commit/85a4f0d30f3dfcf913278fc4f7eec8e287349b10))
* this step should wait or fail. ([1ebfdf4](https://github.com/cds-snc/ai-answers/commit/1ebfdf46b2756f75e1f727dc4ef4fca9de273257))

## [1.26.3](https://github.com/cds-snc/ai-answers/compare/v1.26.2...v1.26.3) (2025-08-06)


### Bug Fixes

* enhance short query validation in ChatPipelineService and update user message count in ChatAppContainer ([854590c](https://github.com/cds-snc/ai-answers/commit/854590c90de4bd11992e6564b96aef8822b3f944))
* modify short query error handling to append messages instead of removing them ([34081e7](https://github.com/cds-snc/ai-answers/commit/34081e7db77848a96dea6888f3a40eca9591373a))
* refine userMessageId handling and enhance sentence count extraction in ChatInterface ([c022c2d](https://github.com/cds-snc/ai-answers/commit/c022c2db6e2f8440db2d652cc63ba50583988cba))
* streamline message rendering in ChatInterface and update userMessageId handling ([c4a5d5e](https://github.com/cds-snc/ai-answers/commit/c4a5d5e7aa41046dc328d424634b3035c0c8a266))
* update site status return value from 'unavailable' to 'available' ([7f4d7c3](https://github.com/cds-snc/ai-answers/commit/7f4d7c35a5c99a030e054c7e4086a06b1dbb7cfe))
* update site status return value to 'available' and simplify service status handling ([12f1eab](https://github.com/cds-snc/ai-answers/commit/12f1eab6007283f3bb5dd39c1f9a29b177385338))
* update userMessageId calculation for AI messages in ChatInterface ([7da3c5a](https://github.com/cds-snc/ai-answers/commit/7da3c5a14c653a0449264d4bbece9693849d944a))
* update userMessageId handling and improve sentence count extraction in ChatInterface ([6fad5c9](https://github.com/cds-snc/ai-answers/commit/6fad5c96240db7b2ba64b1738f83a64d37442b88))
* update userMessageId handling in ChatInterface and adjust parameters in processResponse ([cf99d6b](https://github.com/cds-snc/ai-answers/commit/cf99d6bfe5eaadba3a8bc2d787df957a081f2037))

## [1.26.2](https://github.com/cds-snc/ai-answers/compare/v1.26.1...v1.26.2) (2025-08-06)


### Bug Fixes

* finesse-search-query ([9bbf84e](https://github.com/cds-snc/ai-answers/commit/9bbf84e549cfde4ecc40e990e1a3769250f79ea1))
* finesse-search-query ([2389d72](https://github.com/cds-snc/ai-answers/commit/2389d726822edcded79d1f2dcef51e877db5b96f))
* improve handling of short user queries in chat pipeline ([d89b0a3](https://github.com/cds-snc/ai-answers/commit/d89b0a3ccd0e75dad9a4aef8c8a3504bcac287c2))
* improve handling of short user queries in chat pipeline ([2117eb5](https://github.com/cds-snc/ai-answers/commit/2117eb59101aa61c40df2fabf45d27784180dc3d))

## [1.26.1](https://github.com/cds-snc/ai-answers/compare/v1.26.0...v1.26.1) (2025-08-05)


### Bug Fixes

* example simplified ([e25182f](https://github.com/cds-snc/ai-answers/commit/e25182f78f8850aae5ba1e815cd3994c8627060c))
* update need-permit url ([e99a132](https://github.com/cds-snc/ai-answers/commit/e99a132b50fe9d1d8b4c22c1b263fa05c1efe338))

## [1.26.0](https://github.com/cds-snc/ai-answers/compare/v1.25.0...v1.26.0) (2025-08-05)


### Features

* enhance URL checking logic with HEAD request fallback and impro… ([93efe3d](https://github.com/cds-snc/ai-answers/commit/93efe3d978a4e8066557cc272f2441e63afad8d2))
* enhance URL checking logic with HEAD request fallback and improved error handling ([b233624](https://github.com/cds-snc/ai-answers/commit/b233624a5287ca670be493932e30d8a896199ba0))

## [1.25.0](https://github.com/cds-snc/ai-answers/compare/v1.24.0...v1.25.0) (2025-08-05)


### Features

* implement delete expert evaluation functionality with UI component ([aa4f8e6](https://github.com/cds-snc/ai-answers/commit/aa4f8e6d97bc199e6a3921cf0d2d5c6c25b7320d))

## [1.24.0](https://github.com/cds-snc/ai-answers/compare/v1.23.0...v1.24.0) (2025-08-05)


### Features

* implement branch deletion script for merged branches ([f790577](https://github.com/cds-snc/ai-answers/commit/f7905770af1477970f818410c7088cd09a5d801c))

## [1.23.0](https://github.com/cds-snc/ai-answers/compare/v1.22.0...v1.23.0) (2025-08-05)


### Features

* add log level filter to ChatViewer for improved log management ([d3fe837](https://github.com/cds-snc/ai-answers/commit/d3fe837d039e2c13cbd3780edc8ebdca0e0ea9a6))


### Bug Fixes

* update loadSystemPrompt to include chatId for improved logging ([5c595bd](https://github.com/cds-snc/ai-answers/commit/5c595bdb334b65159cfa0f83f1591cdf98bb1e26))

## [1.22.0](https://github.com/cds-snc/ai-answers/compare/v1.21.1...v1.22.0) (2025-08-01)


### Features

* add createSearchAgent for enhanced search capabilities using 4o-mini model ([e7f0026](https://github.com/cds-snc/ai-answers/commit/e7f00269fa77b616e5f594c5e965fe5b7d18747b))
* add search agent prompt for language translation and query formatting ([4b87c33](https://github.com/cds-snc/ai-answers/commit/4b87c33424995a60abcdd017a25fbbdabc9ff751))
* add searchQuery, translatedQuestion, and originalLang fields to context schema ([dca1dc2](https://github.com/cds-snc/ai-answers/commit/dca1dc2e9ec8282620071b0c4df8fe0ba6b98e3e))
* enhance search handler to integrate SearchAgentService for improved query processing ([1fa3b4a](https://github.com/cds-snc/ai-answers/commit/1fa3b4ab75164df50e1ba45f627820e02ba6b0d3))
* explicitly set new context fields in interaction handling ([974be8a](https://github.com/cds-snc/ai-answers/commit/974be8a943fb0520fef55239df2e4b4e8f64cc5e))
* extend contextSearch and deriveContext to include agentType and additional context fields ([18e4ab4](https://github.com/cds-snc/ai-answers/commit/18e4ab4476f52413125306ec96ae748e7aa26969))
* implement invokeSearchAgent function for handling search agent interactions ([3acdeb5](https://github.com/cds-snc/ai-answers/commit/3acdeb5ef5f8c3f68c9bf53ffbf69dd384aacfd8))


### Bug Fixes

* follow-on-context-ircc-rcmp ([f2f0ece](https://github.com/cds-snc/ai-answers/commit/f2f0eceba17570e21fd4287c806272b9d2c071b5))
* follow-on-context-ircc-rcmp ([b7926d4](https://github.com/cds-snc/ai-answers/commit/b7926d46f88cf15e36070c67792d2941f3d20d56))
* manipulation-names ([cfc1adf](https://github.com/cds-snc/ai-answers/commit/cfc1adf228b28a9b3ff1f8e59c99b304da5c84c1))
* manipulation-names ([cb9a652](https://github.com/cds-snc/ai-answers/commit/cb9a65258f67572f42d29a1ed894497902eec628))
* revert-to-original ([4a33d32](https://github.com/cds-snc/ai-answers/commit/4a33d321fb7ec82e44a78a076722515045135db5))


### Code Refactoring

* remove explicit setting of new context fields in interaction handling ([a91dc52](https://github.com/cds-snc/ai-answers/commit/a91dc524618a52342cae14497d557b852a920588))

## [1.21.1](https://github.com/cds-snc/ai-answers/compare/v1.21.0...v1.21.1) (2025-07-31)


### Bug Fixes

* add-CIRNAC-to-ISC-Scenarios ([0e90c5b](https://github.com/cds-snc/ai-answers/commit/0e90c5b6c216a8d0f66ac37a80cd6354560fd8e6))
* optimize evaluation deletion logic and improve expert feedback h… ([49121f1](https://github.com/cds-snc/ai-answers/commit/49121f19dc6e88eb3483686fc0a49d9d40fa574b))
* optimize evaluation deletion logic and improve expert feedback handling ([66dc31b](https://github.com/cds-snc/ai-answers/commit/66dc31be052ee13760f4837af07fbb67104d1d06))

## [1.21.0](https://github.com/cds-snc/ai-answers/compare/v1.20.0...v1.21.0) (2025-07-30)


### Features

* add User-Agent header to URL check requests ([9d7e630](https://github.com/cds-snc/ai-answers/commit/9d7e630dc90e04cf786c58edb6590ca499a8eae2))
* enhance expert feedback handling in QA match fallback ([422e8e6](https://github.com/cds-snc/ai-answers/commit/422e8e63932295dc202a9f31811c37e8697ab288))
* implement URL validation handler for Canada.ca domains and integrate with existing services ([c7ff67d](https://github.com/cds-snc/ai-answers/commit/c7ff67d8c026acfda40aff8ca02affe738c6473a))
* remove logging of the database connection string ([fdf0d5c](https://github.com/cds-snc/ai-answers/commit/fdf0d5cecf9e83600423b60e35e26a27efb8032e))


### Bug Fixes

* update search page URL pattern to allow query parameters in citation scoring ([fbc0cf9](https://github.com/cds-snc/ai-answers/commit/fbc0cf957333189f056149b1cda80d954c12e872))

## [1.20.0](https://github.com/cds-snc/ai-answers/compare/v1.19.1...v1.20.0) (2025-07-30)


### Features

* add support for deleting only empty evaluations and update related services ([02f68fc](https://github.com/cds-snc/ai-answers/commit/02f68fc7359748b28ab41d14dc2e72171b0dedfa))
* remove unused dbDeleteEvalsHandler import and endpoint ([1a0dee7](https://github.com/cds-snc/ai-answers/commit/1a0dee748846bcac39e350917a7ff431b4c9c26c))
* remove unused dbDeleteEvalsHandler import and endpoint ([579a114](https://github.com/cds-snc/ai-answers/commit/579a114b8ce170ec0d67144036220b286d6048b1))
* track initialization duration in IMVectorService and update logging ([7503a66](https://github.com/cds-snc/ai-answers/commit/7503a6660d54249723c717c5d41c644e63c8a409))
* update memory usage reporting and enhance stats retrieval in IMVectorService ([36e2888](https://github.com/cds-snc/ai-answers/commit/36e2888553daddabb0e0195a838507435b4cca76))
* update VectorService initialization to allow usage during startup ([de3ea29](https://github.com/cds-snc/ai-answers/commit/de3ea29be1038ef531e6ec97745f4d2ff22c2937))


### Bug Fixes

* hide feedback at start ([84904ec](https://github.com/cds-snc/ai-answers/commit/84904eca964b1011fc638a27b34cf40d9c540b9e))

## [1.19.1](https://github.com/cds-snc/ai-answers/compare/v1.19.0...v1.19.1) (2025-07-30)


### Bug Fixes

* add business benefits finder ([c4ab992](https://github.com/cds-snc/ai-answers/commit/c4ab9923c8a3ddadda3157020c7cc80ab573842d))
* add business benefits finder ([db187e1](https://github.com/cds-snc/ai-answers/commit/db187e17be83cb6d07215e696456fce12b78e955))
* department-context-bilingual ([990f12b](https://github.com/cds-snc/ai-answers/commit/990f12b3d63cb3b28de9bc974c03366443df3585))
* department-context-bilingual ([da32567](https://github.com/cds-snc/ai-answers/commit/da32567b89428298284a96068e83bb548194b39e))
* political questions in agenticBase ([da32567](https://github.com/cds-snc/ai-answers/commit/da32567b89428298284a96068e83bb548194b39e))

## [1.19.0](https://github.com/cds-snc/ai-answers/compare/v1.18.0...v1.19.0) (2025-07-29)


### Features

* Increase log fetch limit to 500 and add 'harmful' metric tracking ([3591566](https://github.com/cds-snc/ai-answers/commit/3591566a63b0fea55e6e1039ce4b34e8665ce85f))

## [1.18.0](https://github.com/cds-snc/ai-answers/compare/v1.17.0...v1.18.0) (2025-07-29)


### Features

* add concurrent initialization guard to VectorService classes ([5022fab](https://github.com/cds-snc/ai-answers/commit/5022fab71f901a7ae5374714695e0fe2d6041c2f))

## [1.17.0](https://github.com/cds-snc/ai-answers/compare/v1.16.0...v1.17.0) (2025-07-29)


### Features

* Enhance chat logs and metrics handling ([2acb313](https://github.com/cds-snc/ai-answers/commit/2acb3132abfd1365682a033a91e2a0cdc3e05969))
* Enhance chat logs and metrics handling ([7b330a4](https://github.com/cds-snc/ai-answers/commit/7b330a4570346e53f453e4428111a6d5275d39c4))

## [1.16.0](https://github.com/cds-snc/ai-answers/compare/v1.15.0...v1.16.0) (2025-07-29)


### Features

* add EndUserFeedbackSection component for displaying user feedba… ([58c5da7](https://github.com/cds-snc/ai-answers/commit/58c5da7a8234b772b0ee870e9adb5e313c21bc2e))

## [1.15.0](https://github.com/cds-snc/ai-answers/compare/v1.14.1...v1.15.0) (2025-07-28)


### Features

* add getSetting and setSetting methods to DataStoreService for improved settings management ([cfd8c36](https://github.com/cds-snc/ai-answers/commit/cfd8c36a272a312020d8b4d05103f907fe541513))
* add imvectordb dependency to package.json and package-lock.json ([5999766](https://github.com/cds-snc/ai-answers/commit/599976649b0309779b4a114462b928acb9b5ccc4))
* add link to Vector Administration in AdminPage navigation ([783da5d](https://github.com/cds-snc/ai-answers/commit/783da5da5235f2c0c580fd90aade722d4c1e38f3))
* add SimilarChatsDashboard component for fetching and displaying similar chats ([02857ae](https://github.com/cds-snc/ai-answers/commit/02857ae54090a77aeca3690e27d4c799460629fb))
* add vector administration and service type options to localization files ([133080e](https://github.com/cds-snc/ai-answers/commit/133080eb21fc47e5bc02ee809ee1137cca15345c))
* add vector page routes for English and French languages ([e2e0f0f](https://github.com/cds-snc/ai-answers/commit/e2e0f0fcce81c705f69235a043b96723c1116cab))
* add vector reinitialize handler for reinitializing VectorService ([f0b3746](https://github.com/cds-snc/ai-answers/commit/f0b3746a8fae61222c0ed279636ea9b71155e30d))
* add vector service type selection and update settings management ([2faa1c7](https://github.com/cds-snc/ai-answers/commit/2faa1c70705de06bf66e49a95a9975ae79b67687))
* add vector stats API endpoint with protection middleware ([d6ee403](https://github.com/cds-snc/ai-answers/commit/d6ee403a76d15ce0b1c6be5104946e1e5606b3c0))
* add VectorPage component for managing vector indexes and embeddings ([0182bdd](https://github.com/cds-snc/ai-answers/commit/0182bdd9655afafbf66fd11db5e43dd6275a7ec1))
* enhance findSimilarChats method to use configurable similarity threshold ([3547ace](https://github.com/cds-snc/ai-answers/commit/3547ace7bcf7b3af31523b9fd34f124b55bc72a4))
* enhance sentenceMatchTraceSchema for improved traceability and optional fields ([748d8b5](https://github.com/cds-snc/ai-answers/commit/748d8b5d376a05d214c68ea4b4913547f3d34d63))
* implement DocDBVectorService for vector management and search functionality ([9f15c90](https://github.com/cds-snc/ai-answers/commit/9f15c90643d33eb282e8b6bfb07ed4b56978dc6b))
* implement generateEvals and deleteEvals methods in EvaluationService for evaluation management ([207ee90](https://github.com/cds-snc/ai-answers/commit/207ee904b7acc9675aa58a7cb2de2d9a87bf4174))
* implement getSiteStatus method in DataStoreService for fetching site availability ([e3865bd](https://github.com/cds-snc/ai-answers/commit/e3865bda5f7bdd214e0ca35c74ccd6642e201a74))
* implement getSiteStatus method in DataStoreService for fetching… ([a181b70](https://github.com/cds-snc/ai-answers/commit/a181b701d7813a5add4446813b713586eaea8284))
* implement IMVectorService with embedding management and search functionality ([622b457](https://github.com/cds-snc/ai-answers/commit/622b4579c7074d5a21dcadfd2dcfc192d898dd75))
* implement QA high score fallback for evaluation and enhance embedding similarity search using VectorService ([0e06bdc](https://github.com/cds-snc/ai-answers/commit/0e06bdce7e1690e7a65b78774790edee4830381b))
* implement similarChatsHandler for retrieving similar chats based on embeddings ([e8f2fe2](https://github.com/cds-snc/ai-answers/commit/e8f2fe242b66a9c222635168d65f0ca0b88b8afc))
* implement VectorService for managing embeddings and interactions with validation and memory usage tracking ([db59d9d](https://github.com/cds-snc/ai-answers/commit/db59d9d1ce5b15d5f0c6c83e7577905fed6fc8f1))
* implement VectorServiceFactory for initializing vector services ([8d3162c](https://github.com/cds-snc/ai-answers/commit/8d3162c3bb1d2d972e7d7b45fbc8fe620f21c230))
* integrate vector service initialization and add new vector API endpoints ([596efe4](https://github.com/cds-snc/ai-answers/commit/596efe4c9149860ad503ea25b1917c77a76c252f))
* integrate VectorService for embedding initialization and enhance server startup process ([e0cb01a](https://github.com/cds-snc/ai-answers/commit/e0cb01a6db111200d8e7eb98f33817741a9edb91))
* refactor import of VectorService to use VectorServiceFactory ([67cac2b](https://github.com/cds-snc/ai-answers/commit/67cac2b8d875ccad6b03bcb16049a22759d9dea2))
* refactor VectorService import to use VectorServiceFactory ([bac0c11](https://github.com/cds-snc/ai-answers/commit/bac0c1129c789af70827206f364078c97413afc2))
* remove unused evaluation methods from DataStoreService ([af58c34](https://github.com/cds-snc/ai-answers/commit/af58c345701cef76c53762dd2270e0dcb1f51522))
* remove VectorService implementation and related functionality ([8afa1ad](https://github.com/cds-snc/ai-answers/commit/8afa1ad2c7fee9e5a9806498b4edb72892029fd5))
* update evalNonEmptyCountHandler to count full evaluations and integrate VectorService for expert feedback embeddings ([2365784](https://github.com/cds-snc/ai-answers/commit/2365784299c5e7a83a4ec9791d64a8b53f4b476b))
* update evaluation and vector administration labels in localization files ([fc27314](https://github.com/cds-snc/ai-answers/commit/fc273147dfcdbbddf4d55373419159f0fe133d57))
* update evaluation processing logic and adjust similarity thresholds in config ([5ce107b](https://github.com/cds-snc/ai-answers/commit/5ce107b7d9d74c02a87643ce937c6adb467a3069))
* update findSimilarChats method to use configurable similarity threshold ([7c4c23c](https://github.com/cds-snc/ai-answers/commit/7c4c23cc3da6682839565310b415d9bf925eca60))
* update navigation label in AdminPage and refine EvalPage by removing unused embedding logic ([db0b7bd](https://github.com/cds-snc/ai-answers/commit/db0b7bd14621840a3f934b1f3468afbd95cb30bd))
* update site status fetching to use settings management ([852d498](https://github.com/cds-snc/ai-answers/commit/852d498878c6b34b0e94798aa8a796b3955ed048))


### Bug Fixes

* comment out vector service initialization for debugging purposes ([bf81762](https://github.com/cds-snc/ai-answers/commit/bf81762783dbb026ce0cfaf5d3285991e057eff4))
* comment out vector service initialization for debugging purposes ([8e9d3d4](https://github.com/cds-snc/ai-answers/commit/8e9d3d43f5e5bb629386f251bec0ac24d5bc5ef5))
* update envFile path in launch configuration to use root .env ([9014cce](https://github.com/cds-snc/ai-answers/commit/9014cce48a36ae3f6ccd5582c7304e58b94ee13e))


### Code Refactoring

* replace DataStoreService with EvaluationService for evaluation-related functions ([baadc1e](https://github.com/cds-snc/ai-answers/commit/baadc1e136e10d02bb4917c2705cb4da634e5cfa))

## [1.14.1](https://github.com/cds-snc/ai-answers/compare/v1.14.0...v1.14.1) (2025-07-22)


### Bug Fixes

* enhance FilterPanel to reset date range and preset value on filt… ([6a9fb54](https://github.com/cds-snc/ai-answers/commit/6a9fb5488cb00023137bf6c70f915b7c7dd51c55))
* enhance FilterPanel to reset date range and preset value on filter type change ([e6d381b](https://github.com/cds-snc/ai-answers/commit/e6d381b9dc79f7b6556713f4602dd5abbf07c61f))
* simplify date filter handling and remove unused parameter conversion in dashboards ([1638cb5](https://github.com/cds-snc/ai-answers/commit/1638cb56c29bd9e382d9192838c6e1f03cd57810))

## [1.14.0](https://github.com/cds-snc/ai-answers/compare/v1.13.1...v1.14.0) (2025-07-22)


### Features

* add skipEmptyCleanup option to eval generation and update simil… ([69dc39f](https://github.com/cds-snc/ai-answers/commit/69dc39fd947c628a5adcb692eb76179a5dead62e))
* add skipEmptyCleanup option to eval generation and update similarity thresholds ([d648e5c](https://github.com/cds-snc/ai-answers/commit/d648e5c0c212694bf29c000c2987b7f7d140d0a8))


### Bug Fixes

* remove pagination logic from chat logs handler and update relate… ([1fb0415](https://github.com/cds-snc/ai-answers/commit/1fb0415e4cb9fbfc58a7c7b12825129b5bc80e72))
* remove pagination logic from chat logs handler and update related components ([204d0f4](https://github.com/cds-snc/ai-answers/commit/204d0f4f2c5fa08562de5c0f33e221be4ec167e5))

## [1.13.1](https://github.com/cds-snc/ai-answers/compare/v1.13.0...v1.13.1) (2025-07-18)


### Bug Fixes

* improve export logic by implementing pagination with lastId tracking ([ddb5d1f](https://github.com/cds-snc/ai-answers/commit/ddb5d1f68d9834861b61a1e92fb600f5ea50e675))


### Miscellaneous Chores

* comment out fargate resource configurations in staging environment ([5ff139f](https://github.com/cds-snc/ai-answers/commit/5ff139fcb58b00c219b9f1ba7348394d56b8b2c9))

## [1.13.0](https://github.com/cds-snc/ai-answers/compare/v1.12.0...v1.13.0) (2025-07-18)


### Features

* add export limit input and logging for database export operations ([74af3c9](https://github.com/cds-snc/ai-answers/commit/74af3c9ad5116330eecaf1dc7ab0dc0620724dff))
* add export limit input and logging for database export operations ([abd39fa](https://github.com/cds-snc/ai-answers/commit/abd39fac928040ee2db99ccc4b5133eb798a503d))


### Bug Fixes

* increase Fargate memory to 16GB for production and staging envir… ([288134c](https://github.com/cds-snc/ai-answers/commit/288134c4fc3d43fb5746b159fd6bd4230020bd2f))
* increase Fargate memory to 16GB for production and staging environments ([af591bb](https://github.com/cds-snc/ai-answers/commit/af591bb6b499e739097a98d7861cfb3076c0b7b8))

## [1.12.0](https://github.com/cds-snc/ai-answers/compare/v1.11.0...v1.12.0) (2025-07-18)


### Features

* add API endpoint to delete evaluations within a date range and implement corresponding handler ([080a9a2](https://github.com/cds-snc/ai-answers/commit/080a9a26cf3483bcb39797ac78dbcfb0d4dc4871))
* enhance database export functionality with collection selection and date range ([27d04c3](https://github.com/cds-snc/ai-answers/commit/27d04c33d7d54fbd34623eceb0754f3466318c71))
* implement non-empty eval count endpoint and integrate with Data… ([9671982](https://github.com/cds-snc/ai-answers/commit/96719827eee79dad82c13682e612bc8ede207628))
* implement non-empty eval count endpoint and integrate with DataStoreService ([27d04c3](https://github.com/cds-snc/ai-answers/commit/27d04c33d7d54fbd34623eceb0754f3466318c71))


### Bug Fixes

* adjust export chunk sizes for improved performance ([b5e00c8](https://github.com/cds-snc/ai-answers/commit/b5e00c80e7e2d99f50acdbc130d264f20fcd1bf4))
* adjust export chunk sizes for improved performance ([c7868ed](https://github.com/cds-snc/ai-answers/commit/c7868edf698fc21c728816c71835c67802a2c20a))
* increase fetch timeout to 5 minutes for improved reliability ([edcb424](https://github.com/cds-snc/ai-answers/commit/edcb424755584b4fbfda789dc57a681ad21a4d11))
* update evalBatchProcessingDuration to 30 seconds and ensure evalConcurrency is set ([565168d](https://github.com/cds-snc/ai-answers/commit/565168d3cadb00721f39f2d1b813703a0f511aff))
* update evaluation processing to include time filters and improve empty eval handling ([27d04c3](https://github.com/cds-snc/ai-answers/commit/27d04c33d7d54fbd34623eceb0754f3466318c71))


### Miscellaneous Chores

* update eval configuration for improved performance and limits ([27d04c3](https://github.com/cds-snc/ai-answers/commit/27d04c33d7d54fbd34623eceb0754f3466318c71))

## [1.11.0](https://github.com/cds-snc/ai-answers/compare/v1.10.11...v1.11.0) (2025-07-17)


### Features

* temp fix to margin shenangians ([2871266](https://github.com/cds-snc/ai-answers/commit/2871266db6d59cbd684ce91e639a7443135be7ad))
* temp fix to margin shenangians ([0401652](https://github.com/cds-snc/ai-answers/commit/04016524033684f0346f28241ea42901ee3614c8))


### Bug Fixes

* admin-filter-panel ([cb1b3e0](https://github.com/cds-snc/ai-answers/commit/cb1b3e08aab7bf84a14f597051ab4f68a274ee0c))
* citation link mobile ([814d43c](https://github.com/cds-snc/ai-answers/commit/814d43cf318b37638fd7f58dc47870e40e1d944e))
* clean-up-messages ([d896351](https://github.com/cds-snc/ai-answers/commit/d89635127b348b47bcf22b95dccb1ab46f274d87))
* clean-up-messages ([2a89e3e](https://github.com/cds-snc/ai-answers/commit/2a89e3e31e4e5552d4f90f2c838736f79c5bb083))
* did a thing ([c918164](https://github.com/cds-snc/ai-answers/commit/c918164c3c6bd6d44146d4cf869f712d5009c9de))
* format-load-one-day ([5d40cd1](https://github.com/cds-snc/ai-answers/commit/5d40cd1b361ef06ddac5619f02f5739d8b4b62b7))
* format-load-one-day ([62d38d8](https://github.com/cds-snc/ai-answers/commit/62d38d86b66a7386833628157c41004ac0a798a1))
* local and codespace debugging ([b0e2208](https://github.com/cds-snc/ai-answers/commit/b0e22087e13508a84797f55c146c2735065279b4))
* mobile font for chat ([c41ee16](https://github.com/cds-snc/ai-answers/commit/c41ee16912b36d493e4f9dfa9d50cd32518d5f7f))
* mobile size ([f76025c](https://github.com/cds-snc/ai-answers/commit/f76025c894a29869b71552767e6acf99fd8d0aa6))
* pagination-only-for-chatlogs ([334affa](https://github.com/cds-snc/ai-answers/commit/334affa1c3c8dc73fd7725f2e6c9174c4f82a468))
* passport-fees-refugees ([af4137d](https://github.com/cds-snc/ai-answers/commit/af4137dfd64e36e1e28c569a1cc5363a8628ff20))
* passport-fees-refugees ([98b1898](https://github.com/cds-snc/ai-answers/commit/98b1898076867086d10d6404630a65c72f0e0b42))


### Miscellaneous Chores

* update Dockerfile to install socat and clean up apt cache; modify ECS config to enable execute command in staging ([eeb0588](https://github.com/cds-snc/ai-answers/commit/eeb0588218ead1139065b33a1d0f6a6898c146fb))


### Code Refactoring

* enhance chat logs filtering with aggregation pipeline for department and referring URL ([a69ab72](https://github.com/cds-snc/ai-answers/commit/a69ab72945682e32730b8fe52e19cdba99e999d4))
* improve chat logs filtering with enhanced date handling and aggregation pipeline ([ab6b07c](https://github.com/cds-snc/ai-answers/commit/ab6b07c6925aede09e9111169eb07e1a68f234fa))
* improve chat logs filtering with enhanced date handling and… ([fb75ec6](https://github.com/cds-snc/ai-answers/commit/fb75ec6c6d060d3bfbeb9b9ef4ae46920058d912))
* improve logging and cleanup in in-memory MongoDB setup ([b5bcc75](https://github.com/cds-snc/ai-answers/commit/b5bcc75861503e6fac71fccd25b43fa57abb54fa))

## [1.10.11](https://github.com/cds-snc/ai-answers/compare/v1.10.10...v1.10.11) (2025-07-14)


### Bug Fixes

* correct typo in SAN entries for production environment ([0f4b801](https://github.com/cds-snc/ai-answers/commit/0f4b801d2b23536e6c23f3b5b2c25d8584a87c6a))
* correct typo in SAN entries for production environment ([626abf0](https://github.com/cds-snc/ai-answers/commit/626abf028bd2d98cf633fabd4a130cbf3625cd09))

## [1.10.10](https://github.com/cds-snc/ai-answers/compare/v1.10.9...v1.10.10) (2025-07-14)


### Bug Fixes

* update SAN handling in ACM certificate and add variable definiti… ([89631f2](https://github.com/cds-snc/ai-answers/commit/89631f2cc20e95837830e73b542ee3843b432e6a))

## [1.10.9](https://github.com/cds-snc/ai-answers/compare/v1.10.8...v1.10.9) (2025-07-11)


### Bug Fixes

* documents ([20cb8d8](https://github.com/cds-snc/ai-answers/commit/20cb8d8018a6d88bd26520aeef2f4fe1a105ff6e))
* imm-text-final ([835f31f](https://github.com/cds-snc/ai-answers/commit/835f31f48b469e85e615032eb6b2a8c91858765a))
* manipulation-reminder ([e7494dd](https://github.com/cds-snc/ai-answers/commit/e7494dd380d649605dd4603d0b9e397ad5a0fdf9))

## [1.10.8](https://github.com/cds-snc/ai-answers/compare/v1.10.7...v1.10.8) (2025-07-10)


### Bug Fixes

* block-robots ([394d033](https://github.com/cds-snc/ai-answers/commit/394d033d0c16ec905b0db10c91784b5dabd0c7ae))
* documents ([e4fb7eb](https://github.com/cds-snc/ai-answers/commit/e4fb7ebfb953576f8994c9f57eac1657eaa737c4))

## [1.10.7](https://github.com/cds-snc/ai-answers/compare/v1.10.6...v1.10.7) (2025-07-09)


### Bug Fixes

* character-limit ([494750e](https://github.com/cds-snc/ai-answers/commit/494750ed882087de0bd9fe374ffcad4d066376af))
* redact-emojis-treat-as-profanity ([77a98b0](https://github.com/cds-snc/ai-answers/commit/77a98b0d444c1156c68c46cc479a93dc66000eea))
* revert emoji-stripping changes from PR [#229](https://github.com/cds-snc/ai-answers/issues/229) ([8bc7632](https://github.com/cds-snc/ai-answers/commit/8bc7632f7e098fba6cf08f665133d13b3f4a90ce))
* revert emoji-stripping changes from PR [#229](https://github.com/cds-snc/ai-answers/issues/229) ([33cdb29](https://github.com/cds-snc/ai-answers/commit/33cdb29465b6df4a78795c84ea41d32cc4eadb54))
* revisions ([d55b074](https://github.com/cds-snc/ai-answers/commit/d55b0743e362e4a2b627b42c07bd8f2845b978f4))

## [1.10.6](https://github.com/cds-snc/ai-answers/compare/v1.10.5...v1.10.6) (2025-07-07)


### Bug Fixes

* add-emoji-stripping-to-redactionService ([fc6a8c3](https://github.com/cds-snc/ai-answers/commit/fc6a8c3788668193c9c73cf04f2d5ad8452664de))

## [1.10.5](https://github.com/cds-snc/ai-answers/compare/v1.10.4...v1.10.5) (2025-07-04)


### Bug Fixes

* missed prompts ([928cbc5](https://github.com/cds-snc/ai-answers/commit/928cbc564ff08845459f58e58cef061a09907338))
* update docs add system card ([829f558](https://github.com/cds-snc/ai-answers/commit/829f55815e90dff29e945713318c6595cd1cbce9))

## [1.10.4](https://github.com/cds-snc/ai-answers/compare/v1.10.3...v1.10.4) (2025-07-03)


### Bug Fixes

* final-tweak ([4c3a2ef](https://github.com/cds-snc/ai-answers/commit/4c3a2efd5f2bc4f075e03f1278455b4e2484dd8e))
* generic name pattern removed ([2c7cece](https://github.com/cds-snc/ai-answers/commit/2c7cecec34be4b56f14e5fb27d82b69eefd81ce3))
* name-patterns ([e8b8dbc](https://github.com/cds-snc/ai-answers/commit/e8b8dbc4d2ccc2776846b79e06d321efa74deaaa))

## [1.10.3](https://github.com/cds-snc/ai-answers/compare/v1.10.2...v1.10.3) (2025-06-27)


### Bug Fixes

* simplify chat fetching by removing aggregation and enhancing interaction filtering ([c7353a1](https://github.com/cds-snc/ai-answers/commit/c7353a1ca82cb53c01d25aefdd47e3ddabc47e41))
* streamline context lookup for filtered interactions and enhance date handling ([0184188](https://github.com/cds-snc/ai-answers/commit/018418861f2f6a615989f23e8fd4bbb0f3914db1))
* update health check URL to use dynamic port and add shell option… ([40efcfb](https://github.com/cds-snc/ai-answers/commit/40efcfb99866d86af977db478eb8258b5984b7d8))

## [1.10.2](https://github.com/cds-snc/ai-answers/compare/v1.10.1...v1.10.2) (2025-06-27)


### Bug Fixes

* correct aggregation logic for interactions and ensure proper dat… ([0037081](https://github.com/cds-snc/ai-answers/commit/0037081b4714c10db4190cbc42682c90b5134521))
* correct aggregation logic for interactions and ensure proper date handling ([e74458a](https://github.com/cds-snc/ai-answers/commit/e74458a24fcea8bfcf66c32884d5052b4885c251))

## [1.10.1](https://github.com/cds-snc/ai-answers/compare/v1.10.0...v1.10.1) (2025-06-26)


### Bug Fixes

* enhance sentence count handling in AI messages and improve feedb… ([8a5dab1](https://github.com/cds-snc/ai-answers/commit/8a5dab1db081fd1ee369f3373c6bdfd16f03633f))
* enhance sentence count handling in AI messages and improve feedback component integration ([c4a8298](https://github.com/cds-snc/ai-answers/commit/c4a829873fac0754ebfac1963ccc42e490447748))

## [1.10.0](https://github.com/cds-snc/ai-answers/compare/v1.9.0...v1.10.0) (2025-06-26)


### Features

* refactor chat fetching to use aggregation for improved interact… ([d730377](https://github.com/cds-snc/ai-answers/commit/d73037753a64848e6733e0f6ac2e0aa130d8109a))
* refactor chat fetching to use aggregation for improved interaction handling ([805be26](https://github.com/cds-snc/ai-answers/commit/805be26af1ba6a253391cc03abf829cf33d162cf))


### Bug Fixes

* ensure date is always returned as ISO string in public evaluatio… ([f1c056e](https://github.com/cds-snc/ai-answers/commit/f1c056e9a70e31e95b5929079b55f8e5063095fa))
* ensure date is always returned as ISO string in public evaluation list ([b8f0bfe](https://github.com/cds-snc/ai-answers/commit/b8f0bfe5e9d4c274d84dc6feb74f562b3a635184))

## [1.9.0](https://github.com/cds-snc/ai-answers/compare/v1.8.1...v1.9.0) (2025-06-26)


### Features

* add date field to public evaluation and implement localized date formatting ([feb8ec2](https://github.com/cds-snc/ai-answers/commit/feb8ec268ce0f65f5156909ce3a29991590bfafa))

## [1.8.1](https://github.com/cds-snc/ai-answers/compare/v1.8.0...v1.8.1) (2025-06-24)


### Bug Fixes

* add repository condition to workflow jobs for consistency ([cf28a14](https://github.com/cds-snc/ai-answers/commit/cf28a14230ac20cfec74f3c624819719226b6a91))

## [1.8.0](https://github.com/cds-snc/ai-answers/compare/v1.7.3...v1.8.0) (2025-06-23)


### Features

* add .gitattributes for YAML file handling and ensure newline at end of apprunner.yaml ([6de9888](https://github.com/cds-snc/ai-answers/commit/6de9888fb927e6155730cefd55dd0e2306846b1a))
* add deployment workflow for AWS App Runner ([9ebfcb3](https://github.com/cds-snc/ai-answers/commit/9ebfcb34592f5cfa3e7dfda54222a19729ea546e))
* add GitHub Actions workflow for deploying to AWS App Runner ([7636696](https://github.com/cds-snc/ai-answers/commit/7636696ded7e916d8cf2dd8f69c1f80cd993ace9))
* add initial App Runner configuration file ([7dee23f](https://github.com/cds-snc/ai-answers/commit/7dee23f18d079c036603fa2ad41a7c30cd50ed07))
* add initial App Runner configuration YAML file ([2a7a013](https://github.com/cds-snc/ai-answers/commit/2a7a01358f800d48dbd8e8b4fb7b6067b5d530b4))
* add update-input.json for AWS App Runner configuration ([7836808](https://github.com/cds-snc/ai-answers/commit/783680824f2ee522671f362e2b9975b34b33f676))
* implement public feedback migration and integrate into existing workflows ([2a54f22](https://github.com/cds-snc/ai-answers/commit/2a54f22948896c990158f499eca5d59464e9c831))


### Bug Fixes

* add console logs for database connection string and options ([f1a402b](https://github.com/cds-snc/ai-answers/commit/f1a402bdd3923274ca4577f6bffbeab7622e1a60))
* add HealthCheckConfiguration to update-input.json and deploy-app-runner.yml ([64c192b](https://github.com/cds-snc/ai-answers/commit/64c192b4bb36295a347ea2249185b32f6ca4fe7e))
* add HealthCheckConfiguration to update-input.json and deploy-app-runner.yml ([dbec5fd](https://github.com/cds-snc/ai-answers/commit/dbec5fd71c9c20daccdcd5388c3a1a0c8f741a32))
* adjust formatting in apprunner.yaml for consistency ([5f1d5d5](https://github.com/cds-snc/ai-answers/commit/5f1d5d53260b195360c87f745951aef5b8624070))
* adjust formatting of workflow name in deploy-app-runner.yml ([e4764d4](https://github.com/cds-snc/ai-answers/commit/e4764d44f52ad160560dae444ec0e9407c4e00e2))
* clean up AWS App Runner deployment workflow by removing unnecessary echo statements and improving variable usage ([82fd5b1](https://github.com/cds-snc/ai-answers/commit/82fd5b1295f581b04306026aefe8d8483b1830c4))
* correct formatting of tlsCAFile in db-connect.js ([5ec29cd](https://github.com/cds-snc/ai-answers/commit/5ec29cd997ccda5f3e7c9ef41ce4084c4777c29c))
* correct formatting of unhealthyThreshold in apprunner.yaml ([75d3271](https://github.com/cds-snc/ai-answers/commit/75d32718124c83045638257631f65df7d4ad9e02))
* correct whitespace in connection string assignment in db-connect.js ([fdacd98](https://github.com/cds-snc/ai-answers/commit/fdacd98588200dfcfad3a7bf285b5fc0593cc6ec))
* enhance AWS App Runner deployment workflow by adding instance role ARN and improving JSON validation ([b272abf](https://github.com/cds-snc/ai-answers/commit/b272abfe71aba71879678a7d91c3d3468ad69690))
* enhance AWS App Runner deployment workflow with improved logging and added deployment run ID ([51f44ca](https://github.com/cds-snc/ai-answers/commit/51f44ca5c41f4ab8eaa8575f779e216562263cd5))
* enhance OIDC token debugging and improve permissions structure in deployment workflow ([5855fb6](https://github.com/cds-snc/ai-answers/commit/5855fb6573df1a5724053dba22fbf4293e496d00))
* enhance public feedback metrics handling and visualization in MetricsDashboard and EndUserFeedbackSection ([1402f31](https://github.com/cds-snc/ai-answers/commit/1402f319f6f1bebfae30f2d24615dd7eb718533f))
* improve AWS App Runner deployment workflow with better logging and retries ([b4e6f39](https://github.com/cds-snc/ai-answers/commit/b4e6f39154a5f32dbcf7e8a80aa34b7f973bc186))
* improve command structure and formatting in apprunner.yaml ([cddb1e5](https://github.com/cds-snc/ai-answers/commit/cddb1e58b0791347f29c5fda70353b5b50c45ffd))
* improve formatting and add deployment run ID in App Runner workflow ([4e61818](https://github.com/cds-snc/ai-answers/commit/4e618188ecb8bb869e570b5cfa2e07f674bb0442))
* improve formatting and enhance AWS App Runner deployment workflow ([88c7afd](https://github.com/cds-snc/ai-answers/commit/88c7afdcfa4d7e2bb453ad4e95549c7ed7996103))
* improve formatting and streamline AWS App Runner deployment workflow ([2c77f12](https://github.com/cds-snc/ai-answers/commit/2c77f1284407e06a3f9c3e63427282fe333d83ca))
* improve OIDC token debugging and clarify permissions in deployment workflow ([cc399e2](https://github.com/cds-snc/ai-answers/commit/cc399e2c468c8a69b80dc22fbe6a2300a5eb998c))
* improve OIDC token debugging and clean up AWS credentials configuration ([6ffb9e1](https://github.com/cds-snc/ai-answers/commit/6ffb9e10e2e9061fd92dbbcc3bf28c238429d6ad))
* prompts ([e4450db](https://github.com/cds-snc/ai-answers/commit/e4450db33189b704c4ea0e685db9f0f8ab18780f))
* refine expert and public feedback score checks in MetricsDashboard ([e54a730](https://github.com/cds-snc/ai-answers/commit/e54a730f26ae324d7124c44c95d66492d07171cf))
* refine expert and public feedback score checks in MetricsDashboard ([dd8e273](https://github.com/cds-snc/ai-answers/commit/dd8e273c1a8d5a1557bfdf05ca6b15d7787ed037))
* refine public feedback metrics handling and categorization ([a549c6a](https://github.com/cds-snc/ai-answers/commit/a549c6a370916555558578b21fb11c154e549c7c))
* remove apprunner.yaml configuration file ([0c17bab](https://github.com/cds-snc/ai-answers/commit/0c17babe82a3bac7cfae4eec636f650767e8dd39))
* remove commented default values from health check configuration ([b488e80](https://github.com/cds-snc/ai-answers/commit/b488e802a241cd9dc4e6e9d51f42e9e9ff665ffe))
* remove HealthCheckConfiguration from update-input.json and deploy-app-runner.yml ([b76b2bf](https://github.com/cds-snc/ai-answers/commit/b76b2bfab9ae1284a41ef8581160255053e00b01))
* remove HealthCheckConfiguration from update-input.json and deploy-app-runner.yml ([dc6ed10](https://github.com/cds-snc/ai-answers/commit/dc6ed10d6c623ac5f820cf4453a223318738857b))
* remove obsolete authentication configuration from App Runner deployment ([ac90b07](https://github.com/cds-snc/ai-answers/commit/ac90b072a8930ef67d7a6937b4d52c51a3b7ca27))
* remove space in deployment completion message for App Runner URL ([13d5c0f](https://github.com/cds-snc/ai-answers/commit/13d5c0fad328d9a7f06529dbced6cf29a547966c))
* remove unnecessary checkout step from deploy workflow ([452f39b](https://github.com/cds-snc/ai-answers/commit/452f39bfd5ee74270730d92fe27c61c27dcbac56))
* remove unnecessary steps from AWS App Runner deployment workflow ([4534aa1](https://github.com/cds-snc/ai-answers/commit/4534aa1b6113ce00a4d2efe6c50dd3a065480f3a))
* remove unnecessary whitespace in runtime declaration of apprunner.yaml ([4000f29](https://github.com/cds-snc/ai-answers/commit/4000f29b0b2c6a31f7dc93f251a3a2d838510bdb))
* remove unused echo statements and improve formatting in AWS App Runner deployment workflow ([73bcb30](https://github.com/cds-snc/ai-answers/commit/73bcb30ba13e1772c9ff79064433fc2a2756812c))
* remove unused environment variable declaration in apprunner.yaml ([4a7595e](https://github.com/cds-snc/ai-answers/commit/4a7595ea8a9b70c568268a693faa0a0c3e9349f6))
* remove unused update-input.json generation step from deployment workflow ([020ed7d](https://github.com/cds-snc/ai-answers/commit/020ed7dd7c3eeadee15db46ea239da6e22c110b9))
* reorganize network configuration and health settings in apprunner.yaml ([dd936e2](https://github.com/cds-snc/ai-answers/commit/dd936e2028a65b988666669483220ccb8c261c72))
* streamline AWS App Runner deployment workflow and enhance health check handling ([b80c059](https://github.com/cds-snc/ai-answers/commit/b80c059e971758cefa5b15468c9230add493d562))
* streamline AWS App Runner deployment workflow by removing unused instance role ARN and improving formatting ([9a3c1e8](https://github.com/cds-snc/ai-answers/commit/9a3c1e8d835c6dc5f45decedb258395424caafcc))
* streamline commands formatting in apprunner.yaml ([d1e8dcf](https://github.com/cds-snc/ai-answers/commit/d1e8dcf0289e8c7533dde47fc8f8d0f820f66d50))
* update App Runner deployment port from 8080 to 3001 ([ab363ce](https://github.com/cds-snc/ai-answers/commit/ab363ce7be4179cfc2f2770e2ac7ff842a956300))
* update App Runner workflow and configuration for environment variables ([cce8a7d](https://github.com/cds-snc/ai-answers/commit/cce8a7d3040857bbf9b8753fa14d251f8b859424))
* update AWS App Runner deployment configuration and remove obsolete update-input.json ([23c4ae2](https://github.com/cds-snc/ai-answers/commit/23c4ae26b8f67a99a758ef560b29399fc1197575))
* update AWS App Runner deployment workflow for improved reliability ([7eb2486](https://github.com/cds-snc/ai-answers/commit/7eb2486c0a749ed5e90514d9ea39721f15fde564))
* update AWS App Runner deployment workflow to streamline configuration and improve health check handling ([2a0cbbe](https://github.com/cds-snc/ai-answers/commit/2a0cbbe9520c8b1e967caa6621e90f51b54b9656))
* update build command to include 'npm install' before building ([fa4617a](https://github.com/cds-snc/ai-answers/commit/fa4617add0095acd845a0b27ea76a6d33e91d9d5))
* update build command to use 'npm run build' for App Runner deployment ([05710ff](https://github.com/cds-snc/ai-answers/commit/05710ffbce3ec8accbcd9d1193ba5bb41175dd77))
* update commands formatting in apprunner.yaml for consistency ([46c355d](https://github.com/cds-snc/ai-answers/commit/46c355d5bba85321d1efc43378535d812b4030ab))
* update deployment command to use YAML input for App Runner service ([f6acd86](https://github.com/cds-snc/ai-answers/commit/f6acd86e42848ae37b353ef86e86e0810048bd67))
* update deployment workflow for App Runner service ([31d5216](https://github.com/cds-snc/ai-answers/commit/31d52160cd213bf1a2857ff0b0c7ce817d31378f))
* update deployment workflow for AWS App Runner service ([70edeff](https://github.com/cds-snc/ai-answers/commit/70edeffcdcdba212b596587347e4264f2cb0187e))
* update deployment workflow name and add health check configuration ([a9bce85](https://github.com/cds-snc/ai-answers/commit/a9bce85696b4016c95aa9fa7123b93e0526743a7))
* update deployment workflow to include debug step and clarify runtime and commands ([da84644](https://github.com/cds-snc/ai-answers/commit/da846445585ec8eafb288a3fc4f0dc2ac6f67f04))
* update deployment workflow to use AWS CLI for App Runner service ([bab7491](https://github.com/cds-snc/ai-answers/commit/bab7491b4e04991f5068f78684ad54ab6aef1720))
* update JSON configuration files to use consistent formatting and improve readability ([105ae2d](https://github.com/cds-snc/ai-answers/commit/105ae2dba830c415d0ef82743624ec293f45c681))
* update localization for department metrics in English and French ([ff6a508](https://github.com/cds-snc/ai-answers/commit/ff6a5081301f14de2d581c164b015d45b03b850e))
* update Node.js runtime version to 22 in AWS App Runner configuration ([24454dc](https://github.com/cds-snc/ai-answers/commit/24454dc97195abf6b3a535de39ac7d7a2f0744c4))
* update Node.js runtime version to 22 in AWS App Runner configuration ([e235f36](https://github.com/cds-snc/ai-answers/commit/e235f36148591a3b0a8164b70a9384c357e5d2b2))
* update public feedback scoring threshold and improve localization for helpful/unhelpful labels ([397cb6b](https://github.com/cds-snc/ai-answers/commit/397cb6b263fd5709172bd992410a20f97c4968f2))
* update run command and network port in apprunner.yaml ([5a5a565](https://github.com/cds-snc/ai-answers/commit/5a5a56540484cd02897014eb04779439efbb9095))
* update runtime version to NODEJS_22 in deployment workflow ([4483330](https://github.com/cds-snc/ai-answers/commit/4483330b27a99a1312035c3a417773f9e527ebf8))
* update StartCommand to use 'npm run start-server' in configuration files ([76becad](https://github.com/cds-snc/ai-answers/commit/76becadd4f7c02822c9253377ded7591e2b25b15))
* update StartCommand to use 'npm start-server' in deployment configurations ([8bbd13b](https://github.com/cds-snc/ai-answers/commit/8bbd13bffb6674ac675d74f6719bc95b4b7d65b3))
* update workflow name from 'Deploy to App Runner' to 'Deploy to AWS' ([dda7f9e](https://github.com/cds-snc/ai-answers/commit/dda7f9e66953b97804476560640b14cb5b7ced5c))


### Miscellaneous Chores

* add spaces to test infra ([7522207](https://github.com/cds-snc/ai-answers/commit/752220724f3e21735da479841af7e38bde9005f0))
* add spaces to test infra ([785d3ab](https://github.com/cds-snc/ai-answers/commit/785d3ab61a747df8264d44bd806652a9b8dcce89))
* clean up whitespace and comments in deployment workflow ([754e894](https://github.com/cds-snc/ai-answers/commit/754e894fa830a13d44f305d404bf9de1382068b5))
* fix whitespace in AWS credentials configuration step ([5c1ae5a](https://github.com/cds-snc/ai-answers/commit/5c1ae5a8d979d7ffc170b799aa7dda7db1ed0d9b))
* fix whitespace in AWS credentials configuration step ([22b290d](https://github.com/cds-snc/ai-answers/commit/22b290de9c29420cc1d8c8ff99bd5f8b98c466e5))
* fix whitespace in build command for App Runner deployment ([4b74e94](https://github.com/cds-snc/ai-answers/commit/4b74e94d521379e74bc0d247ec0effeea66b8c21))
* fix whitespace in deploy to App Runner step ([f00113b](https://github.com/cds-snc/ai-answers/commit/f00113b3c9402e0598d2284208e36c588bc597ca))
* fix whitespace in deploy to App Runner step ([4efb45f](https://github.com/cds-snc/ai-answers/commit/4efb45f3ad3ef163647d0f3c3addc090dd3a15f9))
* fix whitespace in permissions section of deployment workflow ([713040b](https://github.com/cds-snc/ai-answers/commit/713040b63db658134d4225f52d2845b43f7d523a))


### Code Refactoring

* comment out export functions in MetricsDashboard ([255d8f3](https://github.com/cds-snc/ai-answers/commit/255d8f37571d0c3d28d01088055966b38e353c45))

## [1.7.3](https://github.com/cds-snc/ai-answers/compare/v1.7.2...v1.7.3) (2025-06-18)


### Bug Fixes

* update feedback survey URLs for English and French locales ([a19a6c0](https://github.com/cds-snc/ai-answers/commit/a19a6c099ae12324e2b248c6caf528c546363de9))
* update feedback survey URLs for English and French locales ([11f49aa](https://github.com/cds-snc/ai-answers/commit/11f49aaabf5ebd93abfc94b84d6b4a975c6850bb))

## [1.7.2](https://github.com/cds-snc/ai-answers/compare/v1.7.1...v1.7.2) (2025-06-18)


### Bug Fixes

* add output tokens ([df12568](https://github.com/cds-snc/ai-answers/commit/df125689873d30127e4a04c7fb3047bea3ffd9e7))
* add table for reasons ([b1ec332](https://github.com/cds-snc/ai-answers/commit/b1ec3321661227908dda73ccdbad726b93c67c61))
* add token count ([df12568](https://github.com/cds-snc/ai-answers/commit/df125689873d30127e4a04c7fb3047bea3ffd9e7))
* add translation keys ([f56757e](https://github.com/cds-snc/ai-answers/commit/f56757e653e20134ca0dcf874f4d0bb99c28f31e))
* output tokens ([79a1c96](https://github.com/cds-snc/ai-answers/commit/79a1c96209f15d4cf99f3a8621edbed8c1abf6d4))
* remove datatables css ([1351bf3](https://github.com/cds-snc/ai-answers/commit/1351bf393587ab53655188bd0d9464646837e03a))

## [1.7.1](https://github.com/cds-snc/ai-answers/compare/v1.7.0...v1.7.1) (2025-06-17)


### Bug Fixes

* renew passport online ([76eb7aa](https://github.com/cds-snc/ai-answers/commit/76eb7aaa7f4acefe8157a5c16f7f757b2a3c5032))

## [1.7.0](https://github.com/cds-snc/ai-answers/compare/v1.6.2...v1.7.0) (2025-06-16)


### Features

* add context agent as tool ([72556c7](https://github.com/cds-snc/ai-answers/commit/72556c7f7fb6eb3da81ea27625bfbbcc585e3e05))


### Bug Fixes

* update default AI model name and add new model configuration ([ae92cd1](https://github.com/cds-snc/ai-answers/commit/ae92cd1be8646e066f5d3f53bb6163cffdd9e0ac))

## [1.6.2](https://github.com/cds-snc/ai-answers/compare/v1.6.1...v1.6.2) (2025-06-11)


### Bug Fixes

* poke to infra ([553e758](https://github.com/cds-snc/ai-answers/commit/553e758d875e982e7696fd91496b10c6b903f987))
* Update ai-models.js ([9c4aec1](https://github.com/cds-snc/ai-answers/commit/9c4aec10231219a8928909a377a48d3f72d5ad16))
* Update ai-models.js ([553e758](https://github.com/cds-snc/ai-answers/commit/553e758d875e982e7696fd91496b10c6b903f987))

## [1.6.1](https://github.com/cds-snc/ai-answers/compare/v1.6.0...v1.6.1) (2025-06-11)


### Bug Fixes

* Update ai-models.js ([a08143e](https://github.com/cds-snc/ai-answers/commit/a08143ead00d5e3e5872c65ada2224078ac5e005))

## [1.6.0](https://github.com/cds-snc/ai-answers/compare/v1.5.0...v1.6.0) (2025-06-02)


### Features

* add public feedback component and integrate into feedback flow ([30fe0c0](https://github.com/cds-snc/ai-answers/commit/30fe0c078aabbdc6b3027f1416bc0438a58daea0))
* add total score to expert feedback and include public feedback fields in export ([38de1e6](https://github.com/cds-snc/ai-answers/commit/38de1e6f860d5a9e20ed1c55ec7a19b601d69d8e))
* enhance feedback handling with explicit feedback types and scores ([8d02892](https://github.com/cds-snc/ai-answers/commit/8d02892b1f3a5cab7987baccf6ea893ec255da55))

## [1.5.0](https://github.com/cds-snc/ai-answers/compare/v1.4.1...v1.5.0) (2025-06-02)


### Features

* add API for fetching table record counts and integrate into Dat… ([1bde77b](https://github.com/cds-snc/ai-answers/commit/1bde77b9fd083d96f18e24a8a931539f5ac52e80))
* add API for fetching table record counts and integrate into DatabasePage ([d731c05](https://github.com/cds-snc/ai-answers/commit/d731c053f46816e57c82c16f1ef5b3e2b7f7ca93))
* add in-memory MongoDB setup and Azure context agent test scripts ([89ad041](https://github.com/cds-snc/ai-answers/commit/89ad041ca163d949697c03ca5b66973bb4739420))
* add repair functionality for timestamps and expert feedback types in DatabasePage and DataStoreService ([8127bc2](https://github.com/cds-snc/ai-answers/commit/8127bc2d1693c110dd525950db18453fd4b6289c))
* enhance chunked upload handling with uploadId support and consi… ([824e51c](https://github.com/cds-snc/ai-answers/commit/824e51cc32d7c6b5a26c6a464ed51487ac8caeb8))
* enhance chunked upload handling with uploadId support and consistent response messages ([dc8f3f1](https://github.com/cds-snc/ai-answers/commit/dc8f3f18e18902457e7b567a740cec94120331f1))
* enhance database import process with chunk handling and improve… ([eb77e4e](https://github.com/cds-snc/ai-answers/commit/eb77e4ef12abd55af51c465c2d3e0be515485f5d))
* enhance database import process with chunk handling and improved error reporting ([d0c713a](https://github.com/cds-snc/ai-answers/commit/d0c713a78d847bcbd325702490feab0282baee68))
* reduce chunk size for file import process to improve performance ([2eec02b](https://github.com/cds-snc/ai-answers/commit/2eec02b84989c594c0fb8b70226cdfaa663bb34f))
* reduce chunk size for file import process to improve performance ([8753383](https://github.com/cds-snc/ai-answers/commit/8753383943dd175f510a1f465e183a0ee75a99a3))
* update chunked upload handling and remove express-fileupload dependency ([b8d482b](https://github.com/cds-snc/ai-answers/commit/b8d482b1eed0f2fb7cb73602eab20b06d158f360))


### Bug Fixes

* change default AI selection from 'azure' to 'openai' ([5ec188c](https://github.com/cds-snc/ai-answers/commit/5ec188c50e7e4e531236520b27605fed95879a13))
* correct API URL handling in development and test environments ([c58feb1](https://github.com/cds-snc/ai-answers/commit/c58feb17dbc71797bd30564eb2d22fa4b117f92f))
* correct API URL handling in development and test environments ([4b980a8](https://github.com/cds-snc/ai-answers/commit/4b980a893d7ed435807b51295315f5dea4e3618a))
* correct API URL handling in development and test environments ([2e41d9e](https://github.com/cds-snc/ai-answers/commit/2e41d9ef07c7410d67887478511bf2665a3f22a3))
* remove @babel/plugin-proposal-private-property-in-object from package.json ([2e561b5](https://github.com/cds-snc/ai-answers/commit/2e561b513ef610c9f0262a920b4a969b3b65522c))
* remove duplicate entry for @babel/plugin-proposal-private-property-in-object in package.json ([ac303dc](https://github.com/cds-snc/ai-answers/commit/ac303dcc72fc69e41c3d5fc98987e208ac5774be))
* update Azure OpenAI client creation to use correct model configuration and add logging ([83e082b](https://github.com/cds-snc/ai-answers/commit/83e082b59d28051d139a061075bb29e86a5655b0))
* update development server URL to include '/api' path ([019e051](https://github.com/cds-snc/ai-answers/commit/019e0512ff7e26a91778653d9eeecb0f265333a5))


### Miscellaneous Chores

* update dependencies and configuration files for improved stabi… ([1fb7ad0](https://github.com/cds-snc/ai-answers/commit/1fb7ad0c55c847e845b7cdba33618ac66fda1be3))
* update dependencies and configuration files for improved stability ([b152f55](https://github.com/cds-snc/ai-answers/commit/b152f55ae81cb369c0b1186f2b425052475a983f))

## [1.4.1](https://github.com/cds-snc/ai-answers/compare/v1.4.0...v1.4.1) (2025-05-23)


### Bug Fixes

* Update memory to valid value ([2284ec8](https://github.com/cds-snc/ai-answers/commit/2284ec87cb7a88ff6e06a8388a0767a09a6ac3c1))
* Update memory to valid value ([1f6a47a](https://github.com/cds-snc/ai-answers/commit/1f6a47a792cd5c4a26e455644c4df7df7374b3d3))

## [1.4.0](https://github.com/cds-snc/ai-answers/compare/v1.3.3...v1.4.0) (2025-05-23)


### Features

* add a unique identifier for each DocumentDB instance ([4c3519c](https://github.com/cds-snc/ai-answers/commit/4c3519c58508469cb7d3024284fae825993c4fe3))
* add a unique identifier for each DocumentDB instance ([e6e6df5](https://github.com/cds-snc/ai-answers/commit/e6e6df57967e3ec566141a7f4aad9941e424c578))
* add logging for embedding creation process in db-persist-interaction ([5481d54](https://github.com/cds-snc/ai-answers/commit/5481d540a9f8eab9dc58a68229bfe23db22324b4))
* add logging for interaction start and end in db-persist-interaction ([44bbb3e](https://github.com/cds-snc/ai-answers/commit/44bbb3e513304a5a29ae5678f589c16a1413a285))
* add logging for invokeHandler execution time in azure-message ([282341d](https://github.com/cds-snc/ai-answers/commit/282341df24c559ba0db58257187f3d75be0e3579))
* add skip button to feedback component ([1e00943](https://github.com/cds-snc/ai-answers/commit/1e00943ee38d03eb874f9193ee87fdc4345f6f6e))
* configure higher throughput for testing Document DB cluster. ([3af01ea](https://github.com/cds-snc/ai-answers/commit/3af01ea7ae28f29331f7616fdc8789c573d22863))
* increase ecs ram to 4gb ([a9431ca](https://github.com/cds-snc/ai-answers/commit/a9431ca884986e2deefac3df7ca4e6c47dd36634))
* increase ecs ram to 4gb ([c5593e8](https://github.com/cds-snc/ai-answers/commit/c5593e8d66930b9bd0893d62d1ef0e924835b7c0))
* increase timeout for URL checks in checkUrlStatus and downloadW… ([5eafd1d](https://github.com/cds-snc/ai-answers/commit/5eafd1da12323a92a99fef7830388a70295af979))
* increase timeout for URL checks in checkUrlStatus and downloadWebPage functions ([e92733e](https://github.com/cds-snc/ai-answers/commit/e92733ea1c158b4f11fa81d85cca704189da1b4c))
* integrate Piscina for worker-based evaluation processing ([be8e6a4](https://github.com/cds-snc/ai-answers/commit/be8e6a45f3270d1abb142703fe45ae57ace02c9f))
* reduce timeout for URL checks in checkUrlStatus and downloadWebPage functions ([029c534](https://github.com/cds-snc/ai-answers/commit/029c534874aa2aefd00f0b015f5ef9afdd6c6171))
* refactor App and HomePage components to improve outage handling and add OutageComponent; update service status messages in locales ([949af68](https://github.com/cds-snc/ai-answers/commit/949af68a1e01517831d4ab28ddf7792d73cfd78c))


### Bug Fixes

* add connection pool settings to database connection options ([7b711f4](https://github.com/cds-snc/ai-answers/commit/7b711f404e7bc32765e9420c5352707c9c7fbe1b))
* add idle timeout to the ALB ([b8fb4f8](https://github.com/cds-snc/ai-answers/commit/b8fb4f82f9ef397e6e143c7fd989bb0d2f76f553))
* add idle timeout to the ALB ([860f2e3](https://github.com/cds-snc/ai-answers/commit/860f2e3c83e96c33a42af88222c72a282b7ac13e))
* configure environment-specific CPU and memory resources ([39bd844](https://github.com/cds-snc/ai-answers/commit/39bd8447f0693eb14fcec6013cc79b00e0ba2e2e))
* configure environment-specific CPU and memory resources ([8a1782b](https://github.com/cds-snc/ai-answers/commit/8a1782ba87a2446e84d914f4dc35c0a50c9afa8e))
* enhance database connection options with additional timeout and pool settings ([40a6381](https://github.com/cds-snc/ai-answers/commit/40a63814face445d647e990f71717f9cf34b7038))
* increase minimum connection pool size for improved database performance ([e732238](https://github.com/cds-snc/ai-answers/commit/e732238d8912e66d17c2fdd3a91617d24d2f704e))
* increase timeout settings for database connections and server routes ([a2c9b5e](https://github.com/cds-snc/ai-answers/commit/a2c9b5effbc75e83d2983ce97e046ad51ecbeded))
* make fmt ([2eff705](https://github.com/cds-snc/ai-answers/commit/2eff705f8355626e5366149741d3665296d8ee55))
* make fmt ([56e311a](https://github.com/cds-snc/ai-answers/commit/56e311a85428bc8b38f7420901e811adac65b9bd))
* optimize logging in ServerLoggingService and AnswerService by removing unnecessary await statements ([cdf6d98](https://github.com/cds-snc/ai-answers/commit/cdf6d98816b50a331a5eb590aa6b8c7442afd4ce))
* refactor OpenAI client creation for improved error handling and consistency ([2a52897](https://github.com/cds-snc/ai-answers/commit/2a52897157518a76db46dcc1a43cb5f69a10e8d9))
* update @cdssnc/gcds-components-react to version 0.34.3 and enhance outage handling in App and OutagePage components ([8dd3b70](https://github.com/cds-snc/ai-answers/commit/8dd3b7018438319c40d1d2f1a158278de5d8c305))
* update Dockerfile to install only production dependencies ([83d4e93](https://github.com/cds-snc/ai-answers/commit/83d4e937446533a212ff56252657ead80b8e8b4e))
* update Dockerfile to install only production dependencies ([6869dd6](https://github.com/cds-snc/ai-answers/commit/6869dd6d444375ebea1723773792fbf790cc6a56))
* update Dockerfile to use --omit=dev for npm install commands ([6f09961](https://github.com/cds-snc/ai-answers/commit/6f099611cf359978e7589dbe76ae7250dfdbb737))
* update package.json and package-lock.json to include @babel/plug… ([a320250](https://github.com/cds-snc/ai-answers/commit/a3202500abd1d5b2fbba171f64aaf737b15884ad))
* update package.json and package-lock.json to include @babel/plugin-proposal-private-property-in-object ([57facd4](https://github.com/cds-snc/ai-answers/commit/57facd483325e0b8c783ef3c6f9c62e73bcc23fa))
* update resources to scale by x2 ([7543c43](https://github.com/cds-snc/ai-answers/commit/7543c437f9876efe6ccb2b7da6d153225d366d09))
* update resources to scale by x2 ([2aada0e](https://github.com/cds-snc/ai-answers/commit/2aada0ead4f40bf486873debf61b4bd9f02ee7f2))
* upgrade ecs resources 4x ([170b5ec](https://github.com/cds-snc/ai-answers/commit/170b5ecb5200b9705a02e4eda79ac9a629e218ce))


### Miscellaneous Chores

* add mongodb-memory-server for in-memory testing and update vit… ([f2e3154](https://github.com/cds-snc/ai-answers/commit/f2e315446cbee27d490390355523428e12c3c83f))
* add mongodb-memory-server for in-memory testing and update vitest configuration ([3840c6f](https://github.com/cds-snc/ai-answers/commit/3840c6f972b514fce50303a82684436e41984e74))
* add vitest as a development dependency in package.json ([65c3ff5](https://github.com/cds-snc/ai-answers/commit/65c3ff51f7263110c00f6c384e9ee148f26cc87c))
* migrate tests to vitest ([6e74188](https://github.com/cds-snc/ai-answers/commit/6e741886511a45eb8573341b00779b1f76c99ec7))

## [1.3.3](https://github.com/cds-snc/ai-answers/compare/v1.3.2...v1.3.3) (2025-05-15)


### Bug Fixes

* improve clarity in README by adjusting wording for AI service in… ([9e93649](https://github.com/cds-snc/ai-answers/commit/9e93649f8f44ba003eb98bfc4a1fe56aeb32697a))
* improve clarity in README by adjusting wording for AI service interaction patterns ([4778193](https://github.com/cds-snc/ai-answers/commit/47781939f7015d71fb8c0a8eddee7acae946eb15))

## [1.3.2](https://github.com/cds-snc/ai-answers/compare/v1.3.1...v1.3.2) (2025-05-15)


### Miscellaneous Chores

* switch to CDS Release Bot ([#132](https://github.com/cds-snc/ai-answers/issues/132)) ([01a7452](https://github.com/cds-snc/ai-answers/commit/01a745260591440792c9154c9a0ab97bc9374676))

## [1.3.1](https://github.com/cds-snc/ai-answers/compare/v1.3.0...v1.3.1) (2025-04-22)


### Miscellaneous Chores

* make fmt ([7b08f25](https://github.com/cds-snc/ai-answers/commit/7b08f258d38d1c90d2f72c97b51d1849b19ed1a7))

## [1.3.0](https://github.com/cds-snc/ai-answers/compare/v1.2.11...v1.3.0) (2025-04-22)


### Features

* update Terraform workflows and ECS configurations for productio… ([7ccb0bb](https://github.com/cds-snc/ai-answers/commit/7ccb0bb81ca59c3a6c23939d86e34ae5b660776e))
* update Terraform workflows and ECS configurations for production and staging environments to add new key ([e06a959](https://github.com/cds-snc/ai-answers/commit/e06a959a0ec645081bd746a85cd4c4fa801521ea))


### Bug Fixes

* enhance embedding client creation to support Azure provider and … ([0efef0e](https://github.com/cds-snc/ai-answers/commit/0efef0e8c239b60373d2c8e16615c298a76b1eac))
* enhance embedding client creation to support Azure provider and improve error handling ([6b21dfd](https://github.com/cds-snc/ai-answers/commit/6b21dfd1b6881b3530872c31b57d2359570a4e4d))
* fmt file and fix comma error ([5ab9df6](https://github.com/cds-snc/ai-answers/commit/5ab9df6df0455ac66c73576135c628db01190f03))
* Rename google_ai_api_key to google_api_key ([9e977c2](https://github.com/cds-snc/ai-answers/commit/9e977c2fc52de8db98ec788e15699b2b2be3a9d6))
* update default AI provider from OpenAI to Azure ([ec4d867](https://github.com/cds-snc/ai-answers/commit/ec4d8679ff3b580a7b36c9e9892c420462b01a27))
* update default AI provider from OpenAI to Azure ([aef40c7](https://github.com/cds-snc/ai-answers/commit/aef40c79203708da3669a7687a25219b1a231e64))
* update embedding creation to include selected AI provider ([2a52107](https://github.com/cds-snc/ai-answers/commit/2a52107d26e0ad78c1797ccbb4d111f562947415))
* update embedding creation to include selected AI provider ([e4701ac](https://github.com/cds-snc/ai-answers/commit/e4701acddbff8e5f26b1e05af8b2ff753ad500f1))
* wrong variable ([b5e122b](https://github.com/cds-snc/ai-answers/commit/b5e122b3f0e39197528d985c35d8859bbf90087d))

## [1.2.11](https://github.com/cds-snc/ai-answers/compare/v1.2.10...v1.2.11) (2025-04-11)


### Bug Fixes

* remove trailing whitespace in user role definition in test.json ([97087f9](https://github.com/cds-snc/ai-answers/commit/97087f944e7520a1a2de423a2a773807c8efe1b5))
* remove trailing whitespace in user role definition in test.json ([b2a13c5](https://github.com/cds-snc/ai-answers/commit/b2a13c5c2659c833b274a9291cb1d078bcb2f077))
* update default embedding model to 'text-embedding-3-large' in ai-models.js ([ac6902e](https://github.com/cds-snc/ai-answers/commit/ac6902e0f2ae21f4e1dab564c0fda7873d91a452))

## [1.2.10](https://github.com/cds-snc/ai-answers/compare/v1.2.9...v1.2.10) (2025-04-11)


### Bug Fixes

* remove -prod suffix from ECS resource names ([f2f0f99](https://github.com/cds-snc/ai-answers/commit/f2f0f999223733ef261557adf74dd080056c7871))
* remove -prod suffix from ECS resource names ([8551dfd](https://github.com/cds-snc/ai-answers/commit/8551dfdf50da9a124b0dc9c933d5bd49bb4da26f))

## [1.2.9](https://github.com/cds-snc/ai-answers/compare/v1.2.8...v1.2.9) (2025-04-11)


### Bug Fixes

* update the arn to use 199 instead of 188 (latest version) ([11ff86b](https://github.com/cds-snc/ai-answers/commit/11ff86b1f5835c5b657aa8d9799d2641af9df97c))
* update the arn to use 199 instead of 188 (latest version) ([ffa5327](https://github.com/cds-snc/ai-answers/commit/ffa5327a5d7d098a177100cfcb6366e9c3e9370e))

## [1.2.8](https://github.com/cds-snc/ai-answers/compare/v1.2.7...v1.2.8) (2025-04-11)


### Bug Fixes

* use environment domain variable for certificates ([750a2e6](https://github.com/cds-snc/ai-answers/commit/750a2e62ddd06515cee4cf14b2df0614a1126d85))
* use environment domain variable for certificates ([6984a28](https://github.com/cds-snc/ai-answers/commit/6984a285058702ab40d0e6cefd920307079de5c6))

## [1.2.7](https://github.com/cds-snc/ai-answers/compare/v1.2.6...v1.2.7) (2025-04-10)


### Bug Fixes

* update claim to use production release ([965b0fb](https://github.com/cds-snc/ai-answers/commit/965b0fb8778df4702199fd715bbbd365aca8087f))
* update claim to use production release ([702760d](https://github.com/cds-snc/ai-answers/commit/702760d3001684cae3bdf2bc4aaad3a994fa7eec))

## [1.2.6](https://github.com/cds-snc/ai-answers/compare/v1.2.5...v1.2.6) (2025-04-10)


### Bug Fixes

* update GitHub workflows to use correct OIDC role name ([d0c5d2c](https://github.com/cds-snc/ai-answers/commit/d0c5d2ceac4bb9cb85d69a34ec4928afde890692))
* update GitHub workflows to use correct OIDC role name ([284241e](https://github.com/cds-snc/ai-answers/commit/284241ea8a337a957f1d7af25dc6d986d73100f1))

## [1.2.5](https://github.com/cds-snc/ai-answers/compare/v1.2.4...v1.2.5) (2025-04-10)


### Bug Fixes

* fix the oidc permissions ([4ed6f76](https://github.com/cds-snc/ai-answers/commit/4ed6f76cfe802dd1bb44ce484fe0b6877448376c))

## [1.2.4](https://github.com/cds-snc/ai-answers/compare/v1.2.3...v1.2.4) (2025-04-10)


### Bug Fixes

* change value from prod to production ([c285833](https://github.com/cds-snc/ai-answers/commit/c28583344ee5cefa3ab6710a668536e6ec1a6ded))
* change value from prod to production ([9b6af2d](https://github.com/cds-snc/ai-answers/commit/9b6af2d1a0c6b13f9766c888c75c7aa756322e7f))

## [1.2.3](https://github.com/cds-snc/ai-answers/compare/v1.2.2...v1.2.3) (2025-04-09)


### Bug Fixes

* correct OIDC role setup for ai-answers GitHub Actions deployment ([b22f490](https://github.com/cds-snc/ai-answers/commit/b22f4906ee23243ad989658ab34cd8e6b6ff3cb5))
* correct OIDC role setup for ai-answers GitHub Actions deployment ([7dd75b8](https://github.com/cds-snc/ai-answers/commit/7dd75b828d30f8994844292bb8e5a06cad3a9396))

## [1.2.2](https://github.com/cds-snc/ai-answers/compare/v1.2.1...v1.2.2) (2025-04-09)


### Bug Fixes

* use correct OIDC role for production terraform apply ([c9ceaf7](https://github.com/cds-snc/ai-answers/commit/c9ceaf7a34638f7d3c42f838cbf152a155fa66e5))
* use correct OIDC role for production terraform apply ([dc7f0e2](https://github.com/cds-snc/ai-answers/commit/dc7f0e206c94d3633b425badc446572d5ff60aae))

## [1.2.1](https://github.com/cds-snc/ai-answers/compare/v1.2.0...v1.2.1) (2025-04-09)


### Bug Fixes

* add release claim to OIDC configuration ([a5e71b7](https://github.com/cds-snc/ai-answers/commit/a5e71b7041485898c0df7549b9eff1f55aee78ff))
* add release claim to OIDC configuration ([7d4fe1a](https://github.com/cds-snc/ai-answers/commit/7d4fe1aabda2908eec8e00a51593de728ad23644))
* correct security group rule for ECS tasks to allow proper commun… ([91d3b79](https://github.com/cds-snc/ai-answers/commit/91d3b793466340f70435562a8f6dcbc091fa1428))
* correct security group rule for ECS tasks to allow proper communication with AWS Systems Manager ([64674be](https://github.com/cds-snc/ai-answers/commit/64674be1b60507e6ffd63af0cf2963184edf8802))
* provide missing vpc_cidr_block input to prod ECS ([cdc73df](https://github.com/cds-snc/ai-answers/commit/cdc73df727fde35a55f5156ee9e352babf57e437))
* provide missing vpc_cidr_block input to prod ECS ([cd61138](https://github.com/cds-snc/ai-answers/commit/cd611385fa088687a4acbfabaf8930cd259fd0c9))
* update readme to trigger release PR update ([b4fa174](https://github.com/cds-snc/ai-answers/commit/b4fa174551a8694cebd0d90f65faf1aebbd77929))
* update readme to trigger release PR update ([2fefc6a](https://github.com/cds-snc/ai-answers/commit/2fefc6a41f7d0be715a911f2646bb9edff199399))

## [1.2.0](https://github.com/cds-snc/ai-answers/compare/v1.1.0...v1.2.0) (2025-03-27)


### Features

* update documentation with minor improvement ([105bb97](https://github.com/cds-snc/ai-answers/commit/105bb9726efa1c0fddc5ab137bb5767ea9985b6c))
* update documentation with minor improvement ([ff03e26](https://github.com/cds-snc/ai-answers/commit/ff03e2625ed2d7afe4807036e8b674427ae9cf94))

## [1.1.0](https://github.com/cds-snc/ai-answers/compare/v1.0.0...v1.1.0) (2025-03-26)


### Features

* add explanation fields to expert feedback for enhanced user input ([c3fb65d](https://github.com/cds-snc/ai-answers/commit/c3fb65df64288a75fe91a5478cef2c942d1e6845))
* add Font Awesome CSS import for icon support ([ecaca25](https://github.com/cds-snc/ai-answers/commit/ecaca254ccdc78304714b98756b4b999f46f399f))
* Add health check fetch on server start ([2e4cb24](https://github.com/cds-snc/ai-answers/commit/2e4cb2495ab85f26e6efaaff393479b9aae2ac2a))
* add release-please automation ([0fb5524](https://github.com/cds-snc/ai-answers/commit/0fb5524fd1676da60c15082f05f9fbfef63efdd7))
* add release-please automation ([aba7bfc](https://github.com/cds-snc/ai-answers/commit/aba7bfcef78c26d7380a19c567d88fa8b9a8e00b))
* add uniqueID to export data for better identification ([d39be4b](https://github.com/cds-snc/ai-answers/commit/d39be4b91449f98dbdd1894142d54e4e2b40ce72))
* add uniqueID to export data for better identification ([f1af80e](https://github.com/cds-snc/ai-answers/commit/f1af80eace3ce22662b7c6c95974607e0d7df587))
* implement exponential backoff strategy and refactor context agent invocation ([500eb33](https://github.com/cds-snc/ai-answers/commit/500eb33e3901d146d9ccdfd80afcb691a2012dcc))


### Bug Fixes

* add valid mock CIDR block for load balancer security group ([303bfeb](https://github.com/cds-snc/ai-answers/commit/303bfeb81953a89612071cb36a7662b9f06ae006))
* enhance uniqueID generation for interactions to handle missing chatId ([41f1505](https://github.com/cds-snc/ai-answers/commit/41f1505e4fe1139c041fce1ef7d5f453c2e6b08e))
* Move health check route before catch-all to fix ALB health checks ([1f7c707](https://github.com/cds-snc/ai-answers/commit/1f7c707e4f9bab5ce698a79ad35d346f552fd756))
* Move health check route before catch-all to fix ALB health checks ([7afee4f](https://github.com/cds-snc/ai-answers/commit/7afee4fc65caaa692eff30e5cb1587a225764173))
* remove 'canceling' and 'canceled' statuses from BatchList component ([6a85cbc](https://github.com/cds-snc/ai-answers/commit/6a85cbc2cf5f4fe32953573cee0efdeb159f6762))
* remove separator in uniqueID generation for interactions ([dfd9b33](https://github.com/cds-snc/ai-answers/commit/dfd9b33d845a7826ccaf779173c9a0238748c24a))
* security group conftest issue ([c635b90](https://github.com/cds-snc/ai-answers/commit/c635b90276a5207de9b3139c4434b8881658caf6))
* update sorting order in BatchList component to use createdAt column ([80635f9](https://github.com/cds-snc/ai-answers/commit/80635f9e705925d2655e569add4b45dd2a0f79a8))


### Code Refactoring

* adjust naming to be account-agnostic across staging and prod ([9e6f5d6](https://github.com/cds-snc/ai-answers/commit/9e6f5d6e5de1b743b50395c82792324b8057b60f))
* streamline batch cancellation and status retrieval logic ([0310982](https://github.com/cds-snc/ai-answers/commit/03109820da74174de269113c31670e7d858278fe))
* streamline batch cancellation and status retrieval logic ([f712754](https://github.com/cds-snc/ai-answers/commit/f71275455891802d3ca2239d7e427f517b6c9614))
* update ContextService tests to improve parameter handling and response structure ([6e4862e](https://github.com/cds-snc/ai-answers/commit/6e4862ed7c240c170e1bc55ced1c6e7618243527))
