
<script setup>
import { ref, onMounted } from "vue";
import moment from "moment";
import { useStore } from "vuex";

const store = useStore();

const loading = ref(true);
const publicationsPopularsData = ref([]);
const publicationsPopularsMessage = ref(null);
const empty = ref(2);

const getResults = async () => {
    loading.value = true;
    publicationsPopularsMessage.value = null;

    try {
        await store.dispatch("articlesPopulars/articlesPopularsDataRequest");

        const status = store.getters["articlesPopulars/getInfosArticlesPopularsStatus"];
        const message = store.getters["articlesPopulars/getInfosArticlesPopularsMessage"];
        const data = store.getters["articlesPopulars/getInfosArticlesPopularsData"];

        if (status === "success") {
            publicationsPopularsData.value = Array.isArray(data) ? data : [];
            empty.value = publicationsPopularsData.value.length > 0 ? 0 : 1;
        } else {
            publicationsPopularsData.value = [];
            publicationsPopularsMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        publicationsPopularsData.value = [];
        publicationsPopularsMessage.value = "Une erreur est survenue lors du chargement des publications.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const article = (slug) => {
    if (slug) {
        window.location.href = `/${slug}`;
    }
};

const author = (slug) => {
    if (slug) {
        window.location.href = `/authors/${slug}`;
    }
};

const getImage = (url) => url || "";

onMounted(() => {
    getResults();
});
</script>

<template>
    <div class="footer-popular-list">

        <article
            class="footer-popular-item"
            v-for="info in publicationsPopularsData"
            :key="info.id"
        >
            <a
                href="#"
                class="popular-image"
                @click.prevent="article(info.slug)"
            >
                <img
                    :src="getImage(info.cover_media?.file_url)"
                    :alt="info.title"
                >
            </a>

            <div class="popular-content">
                <a
                    href="#"
                    class="popular-category"
                    @click.prevent="article(info.slug)"
                >
                    {{ info.categories?.[0]?.name || "Actualité" }}
                </a>

                <h4>
                    <a
                        href="#"
                        @click.prevent="article(info.slug)"
                        v-html="info.short_title || info.title"
                    ></a>
                </h4>

                <div class="popular-meta">
                    <span @click="author(info.author?.slug)" style="cursor: pointer">
                        <i class="far fa-user"></i>
                        {{ info.author?.author_name }}
                    </span>

                    <span>
                        <i class="far fa-calendar-alt"></i>
                        {{ info.published_at ? moment(info.published_at).format("DD/MM/YYYY") : "" }}
                    </span>
                </div>
            </div>
        </article>

    </div>
</template>
