# Agent Memory (Sanitized for Public Repo)

This file contains environment-specific configuration and operational notes.
Replace placeholder values with your actual configuration.

---

## Infrastructure

**QNAP NAS:** SSH alias `qnap` → YOUR_QNAP_IP user `your_user` key `~/.ssh/id_ed25519`
**Home Assistant:** SSH alias `ha` → YOUR_HA_IP user `root` key `~/.ssh/id_ed25519_ha`
**Ollama:** YOUR_OLLAMA_URL (e.g., http://192.168.1.xxx:11434)

---

## API Keys & Tokens

- **Telegram Bot Token:** Set in `.env` (not in this file)
- **OpenRouter API Key:** Set in Hermes config or environment
- **Ollama Cloud API Key:** Set in Hermes config (`config.yaml`)
- **ElevenLabs Voice ID:** Set in Hermes config (`config.yaml`)
- **Sierra:** org_id/agent_id — configure in skill `sierra-api`

---

## Operational Notes

- WSL → Windows port forwarding unreliable; Windows Firewall requires manual admin UAC
- `MESSAGING_CWD` must be WSL-safe path
- User shares long mobile screenshots — prepare OCR/vision for tall, text-heavy images
- Cost-conscious: prefer inexpensive/free LLM models
- Image generation via OpenRouter: `google/gemini-2.5-flash-image` (uses OPENROUTER_API_KEY)

---

## Project References (Sanitized)

**VibeOS Projects:**
1. `vibeos.sh` → caffeinum/vibeOS (Next.js Docker AI demo, needs Anthropic key)
2. `kaansenol5/vibeos` (bare-metal aarch64 OS, QEMU + Pi Zero 2W, `make run`)
3. `viralcode/vib-OS` (multi-arch ARM64/x86_64 kernel, EXT4, Python, TCP/IP)

---

> **Note:** This is a sanitized template. Copy to `~/.hermes/memories/MEMORY.md` and fill in your actual values.