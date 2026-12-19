<script setup>
import { ref, onMounted } from "vue";
import { useStore } from "vuex";

const store = useStore();

const loading = ref(true);
const categoryPopularsData = ref([]);
const categoryPopularsMessage = ref(null);
const empty = ref(2);

const getResults = async () => {
    loading.value = true;
    categoryPopularsMessage.value = null;

    try {
        await store.dispatch("categoryPopulars/categoryPopularsDataRequest");

        const status = store.getters["categoryPopulars/getInfosCategoryPopularsStatus"];
        const message = store.getters["categoryPopulars/getInfosCategoryPopularsMessage"];
        const data = store.getters["categoryPopulars/getInfosCategoryPopularsData"];

        if (status === "success") {
            categoryPopularsData.value = Array.isArray(data) ? data : [];
            empty.value = categoryPopularsData.value.length > 0 ? 0 : 1;
        } else {
            categoryPopularsData.value = [];
            categoryPopularsMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        categoryPopularsData.value = [];
        categoryPopularsMessage.value = "Une erreur est survenue lors du chargement des catégories.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const category = (slug) => {
    if (slug) {
        window.location.href = `/${slug}`;
    }
};

onMounted(() => {
    getResults();
});
</script>

<template>
    <!-- Hot topics START -->
    <div v-if="loading"></div>
    <ul v-else>
        <li @click="category(info.slug)" v-for="info in categoryPopularsData" :key="info.id">
            <a href="#" @click.prevent> {{ info.name?.toUpperCase() }}  <span>›</span></a>
        </li>
    </ul>
    <!-- Hot topics END -->
</template>
