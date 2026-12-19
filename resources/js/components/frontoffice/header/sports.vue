<script setup>
import { ref, onMounted } from "vue";
import moment from "moment";
import { useStore } from "vuex";

const store = useStore();

const loading = ref(true);
const sportsData = ref([]);
const sportsMessage = ref(null);
const empty = ref(2);

const truncateWords = (text, limit = 8) => {
    if (!text) return "";

    const words = text.trim().split(/\s+/);

    return words.length > limit
        ? words.slice(0, limit).join(" ") + "..."
        : text;
};

const getResults = async () => {
    loading.value = true;
    sportsMessage.value = null;

    try {
        await store.dispatch("sports/sportsDataRequest");

        const status = store.getters["sports/getInfosSportsStatus"];
        const message = store.getters["sports/getInfosSportsMessage"];
        const data = store.getters["sports/getInfosSportsData"];

        if (status === "success") {
            sportsData.value = Array.isArray(data) ? data : [];
            empty.value = sportsData.value.length > 0 ? 0 : 1;
        } else {
            sportsData.value = [];
            sportsMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        sportsData.value = [];
        sportsMessage.value = "Une erreur est survenue lors du chargement des articles.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const author = (slug) => {
    if (slug) {
        window.location.href = `/authors/${slug}`;
    }
};

const article = (slug) => {
    if (slug) {
        window.location.href = `/${slug}`;
    }
};

const getImage = (url) => url || "";

onMounted(() => {
    getResults();
});
</script>

<template>
    <div class="container">
        <div v-if="loading">
            <div class="d-flex justify-content-center mt-3">
                <div class="spinner-border text-success" role="status">
                    <span class="sr-only">Loading...</span>
                </div>
            </div>
        </div>

        <div v-else class="row g-4 p-3 flex-fill">
            <div v-if="empty === 1">
                <div class="row">
                    <div class="col-md-3"></div>
                    <div class="col-md-6">
                        <div style="position: relative; height: 250px;">
                            <img
                                src="/assets/images/empty.png"
                                style="width: 100px; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"
                                alt="empty"
                            >
                        </div>
                        <h5 style="text-align: center; margin-top: -50px">
                            {{ sportsMessage }}
                        </h5>
                    </div>
                    <div class="col-md-3"></div>
                </div>
            </div>

            <div v-else-if="empty === 3">
                <div class="row">
                    <div class="col-md-3"></div>
                    <div class="col-md-6">
                        <div style="position: relative; height: 250px;">
                            <img
                                src="/assets/images/error.png"
                                style="width: 100px; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"
                                alt="error"
                            >
                        </div>
                        <h5 style="text-align: center; margin-top: -50px">
                            {{ sportsMessage }}
                        </h5>
                    </div>
                    <div class="col-md-3"></div>
                </div>
            </div>

            <template v-else-if="empty === 0">
                <div
                    v-for="result in sportsData"
                    :key="result.id"
                    class="col-sm-6 col-lg-3"
                >
                    <div class="card bg-transparent" v-if="result.cover_media?.file_url">
                        <img
                            class="card-img rounded"
                            :src="getImage(result.cover_media.file_url)"
                            style="height: 150px; object-fit: cover"
                            :alt="result.short_title"
                        />

                        <div class="card-body px-0 pt-3">
                            <h6 class="card-title mb-0">
                                <span
                                    @click="article(result.slug)"
                                    class="btn-link text-reset fw-bold"
                                    style="cursor: pointer"
                                    v-html="result.short_title"
                                ></span>
                            </h6>

                            <ul class="nav nav-divider align-items-center text-uppercase small mt-2">
                                <li class="nav-item">
                                    <span
                                        @click="author(result.author?.slug)"
                                        class="text-reset btn-link"
                                        style="cursor: pointer"
                                    >
                                        {{ result.author?.author_name }}
                                    </span>
                                </li>
                                <li class="nav-item">
                                    {{ result.published_at ? moment(result.published_at).format("DD/MM/YYYY") : "" }}
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div v-else>
                        <div class="card mb-4">
                            <div class="card-body border rounded-3">
                                <h6 class="card-title mb-0">
                                    <span
                                        @click="article(result.slug)"
                                        style="cursor: pointer"
                                        class="btn-link text-reset fw-bold"
                                        v-html="result.short_title"
                                    ></span>
                                </h6>

                                <p class="card-text" v-html="truncateWords(result.content)"></p>

                                <ul class="nav nav-divider align-items-center text-uppercase small mt-2">
                                    <li class="nav-item">
                                        <span
                                            @click="author(result.author?.slug)"
                                            style="cursor: pointer"
                                            class="text-reset btn-link"
                                        >
                                            {{ result.author?.author_name }}
                                        </span>
                                    </li>
                                    <li class="nav-item">
                                        {{ result.published_at ? moment(result.published_at).format("DD/MM/YYYY") : "" }}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </div>
    </div>
</template>