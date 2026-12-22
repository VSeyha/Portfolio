<template>
  <section id="contact" class="editorial-section contact-section">
    <div class="site-container">
      <div class="contact-grid">
        <!-- Left Column: Bold Editorial Headline & Direct Channels -->
        <div class="contact-lead" v-reveal>
          <div class="section-kicker">05 / Contact</div>
          <h2 class="contact-headline font-display text-theme-primary mb-5">
            Let's Build Something <span class="text-gradient-accent">Great Together.</span>
          </h2>
          <p class="text-body-1 text-theme-secondary mb-8 max-w-460 leading-relaxed">
            Whether you're looking for a backend or full-stack developer, have a project in mind, or want to connect on engineering — I'd be glad to hear from you.
          </p>

          <div class="channels-list">
            <!-- Email (Copyable) -->
            <div
              role="button"
              tabindex="0"
              class="channel-row surface-panel surface-panel--interactive"
              title="Click to copy email address"
              @click="copyEmail"
              @keydown.enter="copyEmail"
            >
              <div class="channel-icon">
                <v-icon size="19">mdi-email-outline</v-icon>
              </div>
              <div class="channel-meta">
                <span class="font-mono text-caption text-theme-muted">EMAIL</span>
                <span class="text-body-2 font-weight-semibold text-theme-primary text-truncate">
                  {{ general.email }}
                </span>
              </div>
              <span class="font-mono text-caption text-accent flex-shrink-0">
                {{ copiedEmail ? 'Copied' : 'Copy' }}
              </span>
            </div>

            <!-- GitHub -->
            <a
              :href="general.github"
              target="_blank"
              rel="noopener noreferrer"
              class="channel-row surface-panel surface-panel--interactive"
            >
              <div class="channel-icon">
                <v-icon size="19">mdi-github</v-icon>
              </div>
              <div class="channel-meta">
                <span class="font-mono text-caption text-theme-muted">GITHUB</span>
                <span class="text-body-2 font-weight-semibold text-theme-primary">
                  Explore repositories &amp; code
                </span>
              </div>
              <v-icon size="16" class="text-theme-muted">mdi-arrow-top-right</v-icon>
            </a>

            <!-- LinkedIn -->
            <a
              :href="general.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="channel-row surface-panel surface-panel--interactive"
            >
              <div class="channel-icon">
                <v-icon size="19">mdi-linkedin</v-icon>
              </div>
              <div class="channel-meta">
                <span class="font-mono text-caption text-theme-muted">LINKEDIN</span>
                <span class="text-body-2 font-weight-semibold text-theme-primary">
                  Connect professionally
                </span>
              </div>
              <v-icon size="16" class="text-theme-muted">mdi-arrow-top-right</v-icon>
            </a>
          </div>
        </div>

        <!-- Right Column: Clean Contact Form -->
        <div class="contact-form-wrap surface-panel pa-6 pa-sm-8" v-reveal="{ delay: 120 }">
          <div class="d-flex align-center justify-space-between mb-6 pb-4 border-b border-theme-subtle">
            <div>
              <h3 class="text-h6 font-weight-bold text-theme-primary font-display mb-1">
                Send a Message
              </h3>
              <p class="text-caption text-theme-muted mb-0">
                Direct inquiries or collaboration notes
              </p>
            </div>
            <a :href="`mailto:${general.email}`" class="mailto-pill font-mono">
              mailto
              <v-icon size="13">mdi-arrow-top-right</v-icon>
            </a>
          </div>

          <v-form ref="formRef" v-model="isFormValid" @submit.prevent="submitForm">
            <v-row dense>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.name"
                  label="Your Name"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  :rules="[v => !!v || 'Name is required']"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.email"
                  label="Your Email"
                  type="email"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  :rules="[
                    v => !!v || 'Email is required',
                    v => /.+@.+\..+/.test(v) || 'Enter a valid email'
                  ]"
                />
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="form.subject"
                  label="Subject"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  :rules="[v => !!v || 'Subject is required']"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="form.message"
                  label="Message"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  rows="4"
                  :rules="[v => !!v || 'Message is required']"
                />
              </v-col>
              <!-- Honeypot field for spam bots -->
              <input
                v-model="form.honey"
                type="text"
                name="_honey"
                tabindex="-1"
                autocomplete="off"
                style="display: none;"
              />
              <v-col cols="12" class="pt-2">
                <button
                  type="submit"
                  class="btn-editorial btn-editorial--primary w-100"
                  :disabled="!isFormValid || submitting"
                >
                  <span>{{ submitting ? 'Sending...' : 'Send Message' }}</span>
                  <v-icon size="17" class="btn-arrow">mdi-arrow-right</v-icon>
                </button>
              </v-col>
            </v-row>
          </v-form>
        </div>
      </div>
    </div>

    <v-snackbar v-model="showSuccess" color="success" timeout="5000" rounded="lg">
      Message sent! Thank you for reaching out — I'll respond shortly.
    </v-snackbar>

    <v-snackbar v-model="showError" color="error" timeout="6000" rounded="lg">
      {{ errorMessage }}
    </v-snackbar>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

const props = defineProps({
  general: {
    type: Object,
    required: true
  }
})

const formRef = ref(null)
const isFormValid = ref(false)
const submitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const errorMessage = ref('')
const copiedEmail = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  honey: ''
})

const copyEmail = async () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard && props.general?.email) {
    try {
      await navigator.clipboard.writeText(props.general.email)
      copiedEmail.value = true
      setTimeout(() => {
        copiedEmail.value = false
      }, 2200)
    } catch (err) {
      console.error('Copy failed:', err)
    }
  }
}

const submitForm = async () => {
  if (!isFormValid.value || submitting.value) return
  if (form.honey) return // Silently ignore bot submissions

  const recipient = props.general?.email
  if (!recipient) return

  submitting.value = true
  showError.value = false

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        _subject: `[Portfolio] ${form.subject.trim()}`,
        _replyto: form.email.trim(),
        _template: 'table',
        _captcha: 'false'
      })
    })

    const data = await response.json().catch(() => ({}))
    if (!response.ok || data.success === 'false') {
      throw new Error(data.message || 'Unable to send message right now.')
    }

    showSuccess.value = true
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    formRef.value?.resetValidation()
  } catch (err) {
    errorMessage.value =
      err?.message || `Could not send message. Please email ${recipient} directly.`
    showError.value = true
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.contact-section {
  padding-bottom: 120px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: start;
}

@media (min-width: 960px) {
  .contact-grid {
    grid-template-columns: 5fr 6fr;
    gap: 56px;
  }
}

.contact-headline {
  font-size: clamp(2.15rem, 4vw, 3.25rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.max-w-460 {
  max-width: 460px;
}

.leading-relaxed {
  line-height: 1.7;
}

.channels-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.channel-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 18px;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.channel-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: var(--accent-primary);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
  flex-shrink: 0;
}

.channel-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.mailto-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 7px;
  font-size: 0.72rem;
  color: var(--accent-primary);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
  text-decoration: none;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}
</style>
