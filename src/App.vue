<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <a class="navbar-brand" href="#">StudyBuddy Planner</a>
      <div class="navbar-nav">
        <router-link class="nav-link" to="/">Dashboard</router-link>
        <router-link class="nav-link" to="/motivation">Motivation</router-link>
        <router-link class="nav-link" to="/about">About</router-link>
      </div>
    </nav>
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>
