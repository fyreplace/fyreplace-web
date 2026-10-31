<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from 'i18next';
	import { navigate, Destination } from '#lib/destinations';
	import { DisplayableError } from '#lib/events';
	import { call, getTokensClient } from '#lib/openapi';
	import SavedValue from '#lib/components/saved-value.svelte';
	import Logo from '#lib/components/branding/logo.svelte';
	import Button from '#lib/components/inputs/button.svelte';
	import TextField from '#lib/components/inputs/text-field.svelte';

	let identifier = $state('');
	let randomCode = $state('');
	let isWaitingForRandomCode = $state(false);
	let token = $state<string>();
	let isLoading = $state(false);

	const isIdentifierValid = $derived(identifier.length >= 3 && identifier.length <= 254);
	const isRandomCodeValid = $derived(randomCode.length >= 8);
	const canSubmit = $derived(isWaitingForRandomCode ? isRandomCodeValid : isIdentifierValid);

	$effect(() => {
		if (token) {
			navigate(Destination.Settings);
		}
	});

	onMount(() => {
		if (window.location.hash && isWaitingForRandomCode) {
			randomCode = window.location.hash.replace('#', '');
			window.location.hash = '';
			createToken();
		}
	});

	function cancel() {
		isWaitingForRandomCode = false;
		randomCode = '';
	}

	async function submit() {
		if (!canSubmit) {
			return;
		} else if (isWaitingForRandomCode) {
			await createToken();
		} else {
			await sendEmail();
		}
	}

	function sendEmail() {
		return call(
			async () => {
				try {
					isLoading = true;
					const client = await getTokensClient();
					await client.createNewToken({ identifier });
					isWaitingForRandomCode = true;
				} finally {
					isLoading = false;
				}
			},
			async (error) => {
				switch (error.response.status) {
					case 400:
						return new DisplayableError('errors.400');

					case 403:
						isWaitingForRandomCode = true;
						return new DisplayableError('login.errors.sendEmail.403');

					case 404:
						return new DisplayableError('login.errors.sendEmail.404');

					default:
						return new DisplayableError();
				}
			}
		);
	}

	function createToken() {
		return call(
			async () => {
				try {
					isLoading = true;
					const client = await getTokensClient();
					token = await client.createToken({ identifier, secret: randomCode });
					isWaitingForRandomCode = false;
				} finally {
					isLoading = false;
				}
			},
			async (error) => {
				switch (error.response.status) {
					case 400:
						return new DisplayableError('account.errors.createToken.400');

					case 404:
						return new DisplayableError('login.errors.createToken.404');

					default:
						return new DisplayableError();
				}
			}
		);
	}
</script>

<SavedValue name="account.identifier" bind:value={identifier} />
<SavedValue name="account.isWaitingForRandomCode" bind:value={isWaitingForRandomCode} />
<SavedValue name="connection.token" bind:value={token} />

<form class="destination">
	<Logo />
	<div class="fields">
		<TextField
			label={t('login.identifier.label')}
			placeholder={t('login.identifier.placeholder')}
			name="username"
			autofocus
			disabled={isWaitingForRandomCode}
			bind:value={identifier}
		/>
		{#if isWaitingForRandomCode}
			<TextField
				label={t('account.randomCode.label')}
				placeholder={t('account.randomCode.placeholder')}
				name="one-time-code"
				autofocus
				bind:value={randomCode}
			/>
			<div class="help">{t('account.help.randomCode')}</div>
		{/if}
	</div>
	<div class="buttons">
		<Button type="button" disabled={!isWaitingForRandomCode || isLoading} onClick={cancel}>
			{t('cancel')}
		</Button>
		<Button type="submit" primary disabled={!canSubmit} loading={isLoading} onClick={submit}>
			{t('destinations.login')}
		</Button>
	</div>
</form>

<style lang="scss">
	@use '#lib/style/mixins' as mixins;

	.destination {
		width: 100%;
		padding: 2em 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2em;

		@include mixins.expanded-height {
			height: 100%;
		}
	}

	.fields {
		width: min-content;
		min-width: 280px;
		display: flex;
		flex-direction: column;
		gap: 1em;
	}

	.help {
		text-align: center;
	}

	.buttons {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1em;
	}
</style>
