<template>
	<div class="rc-actions">
		<div class="rc-download-group">
			<button
				type="button"
				class="rc-btn rc-btn-primary"
				:class="{ 'rc-btn-disabled': !isSupported }"
				:disabled="!isSupported"
				@click="emit('download')"
			>
				{{ downloadLabel }}
			</button>
			<a class="rc-other-versions" :href="releasesUrl" target="_blank">所有版本</a>
		</div>
		<a class="rc-btn rc-btn-outline" href="https://github.com/AkisuzuLightz/Reclarify" target="_blank"
			>{{ githubLabel }}</a
		>
	</div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ isSupported: boolean; downloadLabel: string; releasesUrl: string; githubLabel?: string }>(), {
	githubLabel: '前往 GitHub'
})

const emit = defineEmits<{ download: [] }>()
</script>
