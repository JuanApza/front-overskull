import { defineStore } from "pinia";
import { productosAPI } from "@/services/api";

export const userProductosStore = defineStore("productos", {
  state: () => ({
    productos: [],
    loading: false,
    error: null,
    }),

    actions: {
        async fetchProductos() {
            this.loading = true;
            this.error = null;
            try {
                const response = await productosAPI.getAll();  
                this.productos = response.data;  
            }catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },

        //Update
        async updateProducto(id, data) {
            this.loading = true;
            this.error = null;
            try {
                const response = await productosAPI.update(id, data);
                const index = this.productos.findIndex(prod => prod.id === id);
                if (index !== -1) {
                    this.productos[index] = response.data;
                }
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },

        async deleteProducto(id) {
            this.loading = true;
            this.error = null;
            try{
                await productosAPI.delete(id);
                this.productos = this.productos.filter(prod => prod.id !== id);
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        }
    }
});