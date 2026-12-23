.PHONY: check workflows links secrets

# Everything that can be checked on your own machine.
check: workflows links secrets

workflows:
	actionlint
	zizmor --offline .

links:
	lychee --offline --include-fragments --no-progress '**/*.md'

secrets:
	betterleaks git --redact .
