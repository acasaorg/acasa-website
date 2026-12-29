.PHONY: check typecheck build links secrets

# Everything that can be checked on your own machine.
check: typecheck build links secrets

typecheck:
	bun run check

build:
	OFFLINE_BUILD=1 bun run build

links:
	lychee --offline --include-fragments --no-progress --exclude-path node_modules --exclude-path dist --exclude-path .astro '**/*.md'
	lychee --offline --no-progress --root-dir $(CURDIR)/dist 'dist/**/*.html'

secrets:
	betterleaks git --redact .
