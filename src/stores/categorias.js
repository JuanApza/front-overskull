import { defineStore } from "pinia";
import { categoriesAPI } from "@/services/api";

export const useCategoriasStore = defineStore("categorias", {
  state: () => ({
    categorias: [],
    loading: false,
    error: null,
    }),

    actions: {
        async fetchCategorias() {
            this.loading = true;
            this.error = null;
            try {
                const response = await categoriesAPI.getAll();  
                this.categorias = response.data;  
            }catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },

        //Update
        async updateCategoria(id, data) {
            this.loading = true;
            this.error = null;
            try {
                const response = await categoriesAPI.update(id, data);
                const index = this.categorias.findIndex(cat => cat.id === id);
                if (index !== -1) {
                    this.categorias[index] = response.data;
                }
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },

        async deleteCategoria(id) {
            this.loading = true;
            this.error = null;
            try{
                await categoriesAPI.delete(id);
                this.categorias = this.categorias.filter(cat => cat.id !== id);
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        }
    }
});