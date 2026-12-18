# HUMOR BARRIER

## Project-root contract

**HUMOR_BARRIER is a global, inherited interpretive container.** This repository declares it once at the root of [`project-context.json`](project-context.json). Every child surface in this repository is in scope; the complete object is not copied into every file or feature.

This is a preservation boundary, not a joke filter, content generator, or joke detector. Humor presence is assessed per segment. The root container is always in scope; no individual segment is presumed humorous.

## Inheritance scope

The root declaration applies to the repository's relevant project material, including:

- Browser game source, code comments, and visible interface text.
- Game states, event labels, gameplay sequence, and visual direction.
- The tap-counter example, its state fixture, and its schema.
- Automated tests and validation fixtures.
- README material, contribution guidance, IP/licensing notes, repository metadata, examples, summaries, and reviews.
- Any later documentation, examples, user-interface copy, or source added under this repository.

The shared scope vocabulary also includes stage definitions, scene metadata, dialogue, scene state, and state transitions so that the contract remains compatible with the companion stage-blocking repository. A category being in scope does not assert that the category or a humorous cue currently exists in this repository.

## What it protects

- Exact wording, labels, and character or interface voice.
- Ordering, timing, juxtaposition, and delayed reveals.
- Visual cues, callbacks, and running references whose meaning depends on earlier context.
- Comic and technical readings together when both are supported.
- The distinction between playful presentation and literal game state, measured results, or verified behavior.

A humorous label is not a state transition. A visual gag is not proof that the game performed an underlying operation. A comic description does not change the local-only toy-physics boundary or establish that the game represents neural-network weights.

## Handling sequence

1. Read the relevant surrounding material, not just an isolated line or label.
2. Assess possible humor locally and in context; do not assume every segment is humorous.
3. Preserve the original text, ordering, timing, and visual relationship.
4. Keep any supported comic reading alongside the literal technical reading.
5. If intent is ambiguous, preserve and flag it; ask before deleting, rewriting, or neutralizing it.
6. Do not invent jokes or mark ordinary material as humorous without evidence.

## Repository boundary

“Global” means global within this repository. It does **not** mean that a root object in another Git repository automatically applies here. Shared ownership, GitHub connectivity, links, or sibling-project status do not create inheritance.

Each participating repository must carry its own root-level `humor_barrier` object conforming to the same schema. The companion repository `voxsystems003-afk/JSON-WHEN-USED-AS-AI-STAGE-BLOCKING-` carries its own instance in `scema.script.json`. The two declarations are local instances of one shared contract.

## Annotation and verification status

The `annotations` array in this repository's root declaration is currently empty. This pass does not assert a particular line, label, or event as a confirmed joke. Empty annotations do not disable the barrier and do not establish that no humor exists; they mean no cue was marked without supporting evidence.

A regression test validates the root declaration against a bounded validator implementing every JSON Schema keyword used by this contract, and checks that an invalid cue type is rejected. This is not a full Draft 2020-12 validator and not proof that a model or runtime will obey the contract.

## Operational boundary

The barrier does not rewrite the game, alter collision logic, change UI behavior, or introduce a runtime joke classifier. It governs how project material is interpreted, reviewed, summarized, and transformed. It does not override safety constraints, factual evidence, or an explicit user correction.
