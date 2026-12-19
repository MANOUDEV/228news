
<script setup>
import { ref, onMounted } from "vue";
import moment from "moment";
import { useStore } from "vuex";

const store = useStore();

const loading = ref(true);
const afriqueData = ref([]);
const afriqueMessage = ref(null);
const afriqueState = ref(true);
const diasporaState = ref(false);
const mondeState = ref(false);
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
    afriqueMessage.value = null;

    try {
        await store.dispatch("afrique/afriqueDataRequest");

        const status = store.getters["afrique/getInfosAfriqueStatus"];
        const message = store.getters["afrique/getInfosAfriqueMessage"];
        const data = store.getters["afrique/getInfosAfriqueData"];

        if (status === "success") {
            afriqueData.value = Array.isArray(data) ? data : [];
            empty.value = afriqueData.value.length > 0 ? 0 : 1;
        } else {
            afriqueData.value = [];
            afriqueMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        afriqueData.value = [];
        afriqueMessage.value = "Une erreur est survenue lors du chargement des publications.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const afriqueH = () => {
    mondeState.value = false;
    diasporaState.value = false;
    afriqueState.value = true;
    getResults();
};

const monde = async () => {
    mondeState.value = true;
    diasporaState.value = false;
    afriqueState.value = false;
    loading.value = true;
    afriqueMessage.value = null;

    try {
        await store.dispatch("afrique/mondeDataRequest");

        const status = store.getters["afrique/getInfosMondeStatus"];
        const message = store.getters["afrique/getInfosMondeMessage"];
        const data = store.getters["afrique/getInfosMondeData"];

        if (status === "success") {
            afriqueData.value = Array.isArray(data) ? data : [];
            empty.value = afriqueData.value.length > 0 ? 0 : 1;
        } else {
            afriqueData.value = [];
            afriqueMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        afriqueData.value = [];
        afriqueMessage.value = "Une erreur est survenue lors du chargement des publications.";
        empty.value = 3;
    } finally {
        loading.value = false;
    }
};

const diaspora = async () => {
    mondeState.value = false;
    diasporaState.value = true;
    afriqueState.value = false;
    loading.value = true;
    afriqueMessage.value = null;

    try {
        await store.dispatch("afrique/diasporaDataRequest");

        const status = store.getters["afrique/getInfosDiasporaStatus"];
        const message = store.getters["afrique/getInfosDiasporaMessage"];
        const data = store.getters["afrique/getInfosDiasporaData"];

        if (status === "success") {
            afriqueData.value = Array.isArray(data) ? data : [];
            empty.value = afriqueData.value.length > 0 ? 0 : 1;
        } else {
            afriqueData.value = [];
            afriqueMessage.value = message;
            empty.value = status === "empty" ? 1 : 3;
        }
    } catch (error) {
        afriqueData.value = [];
        afriqueMessage.value = "Une erreur est survenue lors du chargement des publications.";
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
            <br><br><br>
            <div class="d-flex justify-content-center mt-3">
                <div class="spinner-border text-success" role="status">
                    <span class="sr-only">Loading...</span>
                </div>
            </div>
            <br><br><br>
        </div>

        <div v-else class="row g-4 p-3 flex-fill">

            <div v-if="empty === 1">
                <div class="row">
                    <div class="col-md-3"></div>
                    <div class="col-md-6">
                        <div style="position: relative; height: 250px;">
                            <img :src="`/assets/images/empty.png`" style="width: 100px; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);" alt="empty">
                        </div>
                        <h5 style="text-align: center; margin-top: -50px">{{ afriqueMessage }}</h5>
                    </div>
                    <div class="col-md-3"></div>
                </div>
            </div>

            <div v-else-if="empty === 3">
                <div class="row">
                    <div class="col-md-3"></div>
                    <div class="col-md-6">
                        <div style="position: relative; height: 250px;">
                            <img :src="`/assets/images/error.png`" style="width: 100px; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);" alt="empty">
                        </div>
                        <h5 style="text-align: center; margin-top: -50px">{{ afriqueMessage }}</h5>
                    </div>
                    <div class="col-md-3"></div>
                </div>
            </div>

            <!-- Card item START -->
            <div class="col-sm-6 col-lg-3" v-else-if="empty === 0" v-for="result in afriqueData" :key="result.id">
                <div class="card bg-transparent" v-if="result.cover_media?.file_url">
                    <!-- Card img -->
                    <img class="card-img rounded img-header" :src="getImage(result.cover_media.file_url)" :alt="result.title">
                    <div class="card-body px-0 pt-3">
                        <h6 class="card-title mb-0">
                            <span @click="article(result.slug)" style="cursor: pointer" class="btn-link text-reset fw-bold" v-html="truncateWords(result.short_title, 10)"></span>
                        </h6>
                        <!-- Card info -->
                        <ul class="nav nav-divider align-items-center text-uppercase small mt-2" style="font-size: 12px">
                            <li class="nav-item">
                                <span @click="author(result.author?.slug)" style="cursor: pointer" class="text-reset btn-link">{{ result.author?.author_name }}</span>
                            </li>
                            <li class="nav-item">{{ result.published_at ? moment(result.published_at).format("DD/MM/YYYY") : "" }}</li>
                        </ul>
                    </div>
                </div>

                <div v-else>
                    <div class="card mb-4">
                        <div class="card-body border rounded-3">
                            <h6 class="card-title mb-0">
                                <span @click="article(result.slug)" style="cursor: pointer" class="btn-link text-reset fw-bold" v-html="truncateWords(result.short_title, 14)"></span>
                            </h6>
                            <p class="card-text" v-html="truncateWords(result.content, 15)"></p>
                            <!-- Card info -->
                            <ul class="nav nav-divider align-items-center text-uppercase small mt-2">
                                <li class="nav-item">
                                    <span @click="author(result.author?.slug)" style="cursor: pointer" class="text-reset btn-link">{{ result.author?.author_name }}</span>
                                </li>
                                <li class="nav-item">{{ result.published_at ? moment(result.published_at).format("DD/MM/YYYY") : "" }}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row px-3">
                <div class="col-12">
                    <ul class="list-inline mt-3">
                        <li class="list-inline-item">
                            <span style="cursor: pointer" v-if="afriqueState" @click="afriqueH" class="btn btn-sm btn-success">Afrique</span>
                            <span style="cursor: pointer" v-else @click="afriqueH" class="btn btn-sm btn-primary-soft">Afrique</span>
                        </li>

                        <li class="list-inline-item">
                            <span style="cursor: pointer" v-if="mondeState" @click="monde" class="btn btn-sm btn-success">Monde</span>
                            <span style="cursor: pointer" v-else @click="monde" class="btn btn-sm btn-primary-soft">Monde</span>
                        </li>

                        <li class="list-inline-item">
                            <span style="cursor: pointer" v-if="diasporaState" @click="diaspora" class="btn btn-sm btn-success">Diaspora</span>
                            <span style="cursor: pointer" v-else @click="diaspora" class="btn btn-sm btn-primary-soft">Diaspora</span>
                        </li>
                    </ul>
                </div>
            </div>
            <!-- Row END -->
        </div>
    </div>
</template>
