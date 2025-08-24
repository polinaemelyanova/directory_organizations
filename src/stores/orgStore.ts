import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Organization {
  id: number
  name: string
  director: string
  phone: string
}

export const useOrgStore = defineStore('orgStore', () => {
  const organizations = ref<Organization[]>([])
  let idCounter = ref(1)

  function addOrg(org: Omit<Organization, 'id'>) {
    organizations.value.push({ id: idCounter.value++, ...org })
  }

  function deleteOrg(id: number) {
    organizations.value = organizations.value.filter(o => o.id !== id)
  }

  return { organizations, addOrg, deleteOrg }
})
