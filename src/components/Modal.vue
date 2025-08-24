<template>
  <div v-if="visible" class="modal">
    <div class="modal__backdrop">
      <div class="modal__content">
        <h2 class="modal__title">Добавить организацию</h2>

        <label class="modal__label">
          Название:
          <input class="modal__input" v-model="name" type="text" />
        </label>

        <label class="modal__label">
          ФИО директора:
          <input class="modal__input" v-model="director" type="text" />
        </label>

        <label class="modal__label">
          Номер телефона:
          <input class="modal__input" type="text" v-imask="maskOptions" v-model="phone" placeholder="+7 (___) ___-__-__"/>
        </label>

        <div class="modal__buttons">
          <button class="modal__btn" @click="$emit('close')">Отмена</button>
          <button class="modal__btn" :disabled="!isValid" @click="add">ОК</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{
  (e: 'add', org: { name: string; director: string; phone: string }): void,
  (e: 'close'): void
}>()

const name = ref('')
const director = ref('')
const phone = ref('')

const maskOptions = {
  mask: '+{7} (000) 000-00-00'
}

const isValid = computed(() => name.value && director.value && phone.value)

function add() {
  if (!isValid.value) return
  emit('add', { name: name.value, director: director.value, phone: phone.value })
  name.value = ''
  director.value = ''
  phone.value = ''
}
</script>

<style lang="scss" scoped>
.modal {
  &__backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__content {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    min-width: 300px;
  }

  &__title {
    margin-bottom: 20px;
  }

  &__label {
    display: block;
    margin-bottom: 10px;
  }

  &__input {
    width: 100%;
    padding: 5px 8px;
    margin-top: 4px;
    box-sizing: border-box;
  }

  &__buttons {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 20px;

    & > .modal__btn {
      padding: 6px 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background-color: #007bff;
      color: #fff;

      &:hover:not(:disabled) {
        background-color: #0056b3;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }
}
</style>
