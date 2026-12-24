.PHONY: check links secrets

# Everything that can be checked on your own machine.
check: links secrets

links:
	lychee --offline --include-fragments --no-progress '**/*.md'

secrets:
	betterleaks git --redact .
