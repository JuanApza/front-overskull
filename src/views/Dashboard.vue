<template>
    <div class="container mx-auto p-6">
        <h1 class="text-2xl font-bold mb-4 flex justify-center">Prueba Tecnica</h1>
        <div v-if="loading" class="text-center">
            Cargando...
        </div>
        
        <div v-else-if="error" class="text-red-500">
            Error: {{ error }}
        </div>
        
        <div v-else class="grid grid-cols-4 gap-4">
            <!-- Total de categorías -->
            <div class="bg-blue-500 border border-blue-700 text-white p-6 rounded-lg shadow-md
            hover:bg-blue-700 transition hover:cursor-pointer">
                <h3 class="font-semibold text-lg">Categorías</h3>
                <p class="text-4xl">{{ categorias.length }}</p>
            </div>

            <!-- Total de productos -->
            <div class="bg-red-500 border border-red-700 text-white p-6 rounded-lg shadow-md
            hover:bg-red-700 transition hover:cursor-pointer">
                <h3 class="font-semibold text-lg">Total de Productos</h3>
                <p class="text-4xl">{{ productos.length }}</p>
                
            </div>

            <!--Ultima Categoria Creada-->
            <div class="bg-blue-500 border border-blue-700 text-white p-6 rounded-lg shadow-md
            hover:bg-blue-700 transition hover:cursor-pointer">
                <h3 class="font-semibold text-lg">Cat + Reciente</h3>
                <p class="text-2xl">
                    {{ categorias.length ? categorias[categorias.length - 1].nombre : 'N/A' }}
                </p>
            </div>

            <!--Ultimo Producto Creado-->
            <div class="bg-red-500 border border-red-700 text-white p-6 rounded-lg shadow-md
            hover:bg-red-700 transition hover:cursor-pointer">
                <h3 class="font-semibold text-lg">Prod + Reciente</h3>
                <p class="text-2xl">
                    {{ productos.length ? productos[productos.length - 1].nombre : 'N/A' }}
                </p>
            </div>    
        </div>    
    </div>
</template>

<script setup>
import { onMounted, ref, watch, computed } from 'vue';
import { categoriesAPI } from '@/services/api';
import { productosAPI } from '@/services/api';

const productos = ref([]);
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
    fetchCategorias();
    fetchProductos();
});
</script>

<style lang="scss" scoped>

</style>