import { computed, ref, watch } from "vue";

export function leavesOf(p) {
  return p.mods.length > 0 ? p.mods.map((s) => ({
    id: s.id,
    imgUrl: s.imgUrl,
    title: s.title,
    description: s.description,
    unsupportedMods: s.unsupportedMods
  })) : [
    {
      id: p.id,
      imgUrl: p.imgUrl,
      title: p.title,
      description: p.description,
      unsupportedMods: []
    }
  ];
}

export function useModSelection(mod, modId) {
  const hasParams = computed(() => (mod.value?.parameters.length ?? 0) > 0);
  const selectedParamIndex = ref(0);
  const selectedVariantIndex = ref(0);
  const selectedParam = computed(
    () => mod.value?.parameters[selectedParamIndex.value] ?? null
  );
  const selectedLeaves = computed(() => selectedParam.value ? leavesOf(selectedParam.value) : []);
  const selectedLeaf = computed(() => selectedLeaves.value[selectedVariantIndex.value] ?? null);
  const currentLeafId = computed(() => {
    if (!mod.value) return null;
    if (!hasParams.value) return mod.value.id;
    return selectedLeaf.value?.id ?? null;
  });
  function selectParam(i2) {
    selectedParamIndex.value = i2;
  }
  function prevVariant() {
    const n2 = selectedLeaves.value.length;
    if (n2 > 0) selectedVariantIndex.value = (selectedVariantIndex.value - 1 + n2) % n2;
  }
  function nextVariant() {
    const n2 = selectedLeaves.value.length;
    if (n2 > 0) selectedVariantIndex.value = (selectedVariantIndex.value + 1) % n2;
  }
  watch(modId, () => {
    selectedParamIndex.value = 0;
    selectedVariantIndex.value = 0;
  });
  watch(selectedParamIndex, () => {
    selectedVariantIndex.value = 0;
  });
  return {
    hasParams,
    selectedParamIndex,
    selectedParam,
    selectedLeaves,
    selectedLeaf,
    currentLeafId,
    selectParam,
    prevVariant,
    nextVariant
  };
}
