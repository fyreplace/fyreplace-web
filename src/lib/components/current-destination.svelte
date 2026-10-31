<script lang="ts">
	import { page } from '$app/state';
	import { allDestinations, Destination } from '#lib/destinations';

	interface Props {
		destination: Destination;
	}

	let { destination = $bindable() }: Props = $props();

	$effect(() => {
		destination = allDestinations.find((d) => d.route === page.url.pathname) ?? Destination.Feed;
	});
</script>
