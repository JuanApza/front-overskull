<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>

  <nav class="bg-gray-300 flex p-4 items-center justify-center gap-8 text-blue-700 font-bold"> 

    <router-link 
    class="inline-flex px-4 py-2 
    hover:border-blue-500 transition  hover:text-white" 
    to="/Dashboard">Dashboard</router-link>
    <router-link 
    class="inline-flex px-4 py-2
    hover:border-blue-500 transition  hover:text-white" 
    to="/categorias">Categorías</router-link>
    <router-link 
    class="inline-flex px-4 py-2
    hover:border-blue-500 transition  hover:text-white" 
    to="/productos">Productos</router-link>
  </nav>

  <RouterView />
</template>
