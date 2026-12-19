import api from "@/services/axios";

const state = () => ({
    infosDiasporaStatus: null,
    infosDiasporaMessage: null,
    infosDiasporaData: [],

    infosAfriqueStatus: null,
    infosAfriqueMessage: null,
    infosAfriqueData: [],

    infosMondeStatus: null,
    infosMondeMessage: null,
    infosMondeData: [],
});

const getters = {
    getInfosDiasporaStatus(state) {
        return state.infosDiasporaStatus;
    },

    getInfosDiasporaMessage(state) {
        return state.infosDiasporaMessage;
    },

    getInfosDiasporaData(state) {
        return state.infosDiasporaData;
    },

    getInfosAfriqueStatus(state) {
        return state.infosAfriqueStatus;
    },

    getInfosAfriqueMessage(state) {
        return state.infosAfriqueMessage;
    },

    getInfosAfriqueData(state) {
        return state.infosAfriqueData;
    },

    getInfosMondeStatus(state) {
        return state.infosMondeStatus;
    },

    getInfosMondeMessage(state) {
        return state.infosMondeMessage;
    },

    getInfosMondeData(state) {
        return state.infosMondeData;
    },
};

const actions = {
    async diasporaDataRequest({ commit }) {
        commit("setInfosDiasporaStatus", "loading");
        commit("setInfosDiasporaMessage", null);

        try {
            const response = await api.get("/frontoffice/header/diaspora");

            commit("setInfosDiasporaStatus", "success");
            commit("setInfosDiasporaMessage", response.data.message ?? null);
            commit(
                "setInfosDiasporaData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosDiasporaStatus", "error");
            commit(
                "setInfosDiasporaMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosDiasporaData", []);

            return null;
        }
    },

    async afriqueDataRequest({ commit }) {
        commit("setInfosAfriqueStatus", "loading");
        commit("setInfosAfriqueMessage", null);

        try {
            const response = await api.get("/frontoffice/header/afrique");

            commit("setInfosAfriqueStatus", "success");
            commit("setInfosAfriqueMessage", response.data.message ?? null);
            commit(
                "setInfosAfriqueData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosAfriqueStatus", "error");
            commit(
                "setInfosAfriqueMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosAfriqueData", []);

            return null;
        }
    },

    async mondeDataRequest({ commit }) {
        commit("setInfosMondeStatus", "loading");
        commit("setInfosMondeMessage", null);

        try {
            const response = await api.get("/frontoffice/header/monde");

            commit("setInfosMondeStatus", "success");
            commit("setInfosMondeMessage", response.data.message ?? null);
            commit(
                "setInfosMondeData",
                Array.isArray(response.data.data) ? response.data.data : [],
            );

            return response.data.data;
        } catch (error) {
            commit("setInfosMondeStatus", "error");
            commit(
                "setInfosMondeMessage",
                error.response?.data?.message ?? "Erreur réseau",
            );
            commit("setInfosMondeData", []);

            return null;
        }
    },
};

const mutations = {
    setInfosDiasporaStatus(state, value) {
        state.infosDiasporaStatus = value;
    },

    setInfosDiasporaMessage(state, value) {
        state.infosDiasporaMessage = value;
    },

    setInfosDiasporaData(state, value) {
        state.infosDiasporaData = value;
    },

    setInfosAfriqueStatus(state, value) {
        state.infosAfriqueStatus = value;
    },

    setInfosAfriqueMessage(state, value) {
        state.infosAfriqueMessage = value;
    },

    setInfosAfriqueData(state, value) {
        state.infosAfriqueData = value;
    },

    setInfosMondeStatus(state, value) {
        state.infosMondeStatus = value;
    },

    setInfosMondeMessage(state, value) {
        state.infosMondeMessage = value;
    },

    setInfosMondeData(state, value) {
        state.infosMondeData = value;
    },
};

export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations,
};
