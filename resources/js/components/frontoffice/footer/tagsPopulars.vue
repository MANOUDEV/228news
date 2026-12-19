
<script setup>
import { ref, onMounted } from "vue";
import { useStore } from "vuex";

const store = useStore();

const loading = ref(true);
const tagsPopularsData = ref([]);
const tagsPopularsMessage = ref(null);
const empty = ref(2);

const getResults = async () => {
    loading.value = true;
    tagsPopularsMessage.value = null;

    try {
        await store.dispatch("tagsPopulars/tagsPopularsDataRequest");

        const status = store.getters["tagsPopulars/getInfosTagsPopularsStatus"];
        const message = store.getters["tagsPopulars/getInfosTagsPopularsMessage"];
        const data = store.getters["tagsPopulars/getInfosTagsPopularsData"];

        if (status === "success") {
            tagsPopularsData.value = Array.isArray(data) ? data : [];
            empty.value = tagsPopularsData.value.length > 0 ? 0 : 1;
        } else {
            tagsPopularsData.value = [];
            tagsPopularsMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        tagsPopularsData.value = [];
        tagsPopularsMessage.value = "Une erreur est survenue lors du chargement des tags.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const tag = (slug) => {
    if (slug) {
        window.location.href = `/tags/${slug}`;
    }
};

onMounted(() => {
    getResults();
});
</script>

<template>
    <!-- Hot topics START -->
        <a v-if="loading" href="#"></a>
        <a
            v-else
            href="#"
            v-for="info in tagsPopularsData"
            class="tag"
            :key="info.id"
            @click.prevent="tag(info.slug)"
            style="cursor: pointer"
        >
           # {{ info.name }}
        </a> 
    <!-- Hot topics END -->
</template>
