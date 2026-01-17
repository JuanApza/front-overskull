<template>
    <div class="container mx-auto p-6">
        <h1 class="text-2xl font-bold mb-4">Productos</h1>
        
        <div v-if="loading" class="text-center">
            Cargando...
        </div>
        
        <div v-else-if="error" class="text-red-500">
            Error: {{ error }}
        </div>
        
        <div v-else class="grid gap-4">
            <div 
                v-for="p in productos" 
                :key="p.id"
                class="p-4 bg-white shadow rounded-lg border border-gray-200"
            >
                <h3 class="font-semibold text-lg">{{ p.nombre }}</h3>
                <p class="text-sm text-gray-500">ID: {{ p.id }}</p>
                <p class="text-xs text-gray-400">Nombre: {{ p.nombre }}</p>
                <p class="text-xs text-gray-400">Precio: ${{ p.precio }}</p>
                <p class="text-xs text-gray-400">Categoria: {{ p.categoria_id }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { productosAPI } from '@/services/api';

const productos = ref([]);
const loading = ref(false);
const error = ref(null);

const fetchProductos = async () => {
    loading.value = true;
    error.value = null;
    try {
        const response = await productosAPI.getAll();
        productos.value = response.data;
    } catch (err) {
        error.value = err.message;
        console.error('Error al cargar productos:', err);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchProductos();
});
</script>

<style lang="scss" scoped>

</style>