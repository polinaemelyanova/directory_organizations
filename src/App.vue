<template>
  <div class="app">
    <h1 class="app__title">Справочник организаций</h1>
    <div class="app__table-header">
      <input v-model="search" placeholder="Найти по ФИО" class="app__search-input" />
      <button class="app__btn" @click="showModal = true">Добавить</button>
    </div>

    <OrgTable
      :organizations="filteredOrganizations"
      @delete="orgStore.deleteOrg"
    />

    <OrgModal
      :visible="showModal"
      @add="handleAdd"
      @close="showModal = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import OrgTable from './components/Table.vue'
import OrgModal from './components/Modal.vue'
import { useOrgStore } from './stores/orgStore'

const orgStore = useOrgStore()
const showModal = ref(false)
const search = ref('')

function handleAdd(org: { name: string; director: string; phone: string }) {
  orgStore.addOrg(org)
  showModal.value = false
}

// Фильтрация по ФИО директора
const filteredOrganizations = computed(() => {
  if (!search.value) return orgStore.organizations
  return orgStore.organizations.filter(org =>
    org.director.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<style lang="scss" scoped>
.app {
  width: 90%;
  max-width: 1200px;
  margin: 20px auto;
  font-family: Arial, sans-serif;

  &__title {
    margin-bottom: 15px;
  }

  &__table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    & > .app__search-input {
      flex: 1;
      max-width: 200px;
      padding: 5px 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    & > .app__btn {
      padding: 6px 12px;
      border: none;
      border-radius: 4px;
      background-color: #007bff;
      color: #fff;
      cursor: pointer;

      &:hover {
        background-color: #0056b3;
      }
    }
  }
}

</style>
