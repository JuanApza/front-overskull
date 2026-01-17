<template>
    <div class="container mx-auto p-6">
        <h1 class="text-2xl font-bold mb-4">Categorías</h1>
        
        <div v-if="loading" class="text-center">
            Cargando...
        </div>
        
        <div v-else-if="error" class="text-red-500">
            Error: {{ error }}
        </div>
        
        <div v-else class="grid gap-4">
            <div 
                v-for="c in categorias" 
                :key="c.id"
                class="p-4 bg-white shadow rounded-lg border border-gray-200"
            >
                <h3 class="font-semibold text-lg">{{ c.nombre }}</h3>
                <p class="text-sm text-gray-500">ID: {{ c.id }}</p>
                <p class="text-xs text-gray-400">Creado: {{ new Date(c.created_at).toLocaleDateString() }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { categoriesAPI } from '@/services/api';

const categorias = ref([]);
const loading = ref(false);
const error = ref(null);

const fetchCategorias = async () => {
    loading.value = true;
    error.value = null;
    try {
        const response = await categoriesAPI.getAll();
        categorias.value = response.data;
    } catch (err) {
        error.value = err.message;
        console.error('Error al cargar categorías:', err);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchCategorias();
});
</script>

<style lang="scss" scoped>

</style>