<template>
  <div class="table-container">
    <table>
      <thead>
      <tr>
        <th @click="sortBy('name')">Название</th>
        <th @click="sortBy('director')">ФИО директора</th>
        <th>Номер телефона</th>
        <th class="action-col"> </th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="org in paginatedData" :key="org.id">
        <td class="wrap-text">{{ org.name }}</td>
        <td class="wrap-text">{{ org.director }}</td>
        <td class="wrap-text">{{ org.phone }}</td>
        <td class="action-col">
          <button class="button-delete" @click="$emit('delete', org.id)">❌</button>
        </td>
      </tr>
      <tr v-if="paginatedData.length === 0">
        <td colspan="4" class="no-data">Данных нет</td>
      </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button class="pag-btn" :disabled="currentPage === 1 || totalPages === 0" @click="currentPage--"><div class="arrow-left"></div></button>
      <span>Страница {{ currentPage }}</span>
      <button class="pag-btn" :disabled="currentPage === totalPages || totalPages === 0" @click="currentPage++"><div class="arrow-right"></div></button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'
import type { Organization } from '../stores/orgStore'

const props = defineProps<{ organizations: Organization[] }>()
const emit = defineEmits<{ (e: 'delete', id: number): void }>()

const currentPage = ref(1)
const pageSize = 5
const sortField = ref<keyof Organization | ''>('')
const sortOrder = ref(1)

function sortBy(field: keyof Organization) {
  if (sortField.value === field) {
    sortOrder.value *= -1
  } else {
    sortField.value = field
    sortOrder.value = 1
  }
}

const sortedData = computed(() => {
  if (!sortField.value) return props.organizations
  return [...props.organizations].sort((a, b) => {
    if (a[sortField.value] < b[sortField.value]) return -1 * sortOrder.value
    if (a[sortField.value] > b[sortField.value]) return 1 * sortOrder.value
    return 0
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(sortedData.value.length / pageSize)))
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return sortedData.value.slice(start, start + pageSize)
})

watch(sortedData, () => {
  if (currentPage.value > totalPages.value) currentPage.value = totalPages.value || 1
})
</script>

<style lang="scss" scoped>
.table-container {
  height: 450px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 10px;
  background-color: #fff;
  overflow: hidden;

  table {
    width: 100%;
    border-collapse: collapse;
    flex: 1;
    overflow-y: auto;
    display: block;

    thead,
    tbody {
      display: table;
      width: 100%;
      table-layout: fixed;
    }

    th {
      cursor: pointer;
      border-bottom: 1px solid #ccc;
      background-color: #f0f0f0;
      padding: 8px;
      text-align: left;
      word-wrap: break-word;
    }

    td {
      padding: 8px;
      text-align: left;
      border-bottom: 1px solid #eee;
      word-wrap: break-word;

      &.wrap-text {
        white-space: normal; // перенос текста
        word-break: break-word;
      }


        .button-delete {
          cursor: pointer;
          background-color: transparent;
          border: none;
        }

    }

    .no-data {
      text-align: center;
      color: #888;
      padding: 20px 0;
    }
  }

  .pagination {
    margin-top: 10px;
    text-align: center;

    .pag-btn {
      border: none;
      background-color: transparent;

      &:disabled {
        opacity: 0.3;
      }

      .arrow-left,
      .arrow-right {
        width: 12px;
        height: 12px;
        border-top: 2px solid #000 !important;
        border-right: 2px solid #000 !important;
        display: inline-block;
        transition: 1s;
        margin: 16px 0 0 10px;
      }

      .arrow-left {
        transform: rotate(-135deg);
        margin-right: 10px;
      }

      .arrow-right {
        transform: rotate(45deg);
      }
    }
  }

  // Адаптивность
  @media (max-width: 1024px) {
    padding: 8px;

    table {
      th,
      td {
        font-size: 14px;
      }
    }
  }

  @media (max-width: 600px) {
    height: auto;

    table {
      th,
      td {
        font-size: 12px;
        padding: 6px;
      }
    }

    .pagination {
      font-size: 12px;
    }
  }
}

.action-col {
  width: 40px;
  text-align: center;
  white-space: nowrap;
}

</style>
