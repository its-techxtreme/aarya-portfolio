import io

path = 'c:\\Users\\notte\\OneDrive\\Desktop\\Aarya-Portfolio\\assets\\css\\style.css'
with io.open(path, 'r', encoding='utf-8') as f:
    css = f.read()

addition = '''

/* toast popup for unlinked socials */
.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  background-color: var(--surface-raised);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-left: 4px solid var(--accent-rose);
  padding: 14px 24px;
  border-radius: var(--radius-8);
  font-size: var(--fs-7);
  box-shadow: var(--shadow-2);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.35s ease, opacity 0.35s ease;
  z-index: 10;
  max-width: calc(100% - 32px);
  text-align: center;
}

.toast.show {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}
'''

with io.open(path, 'a', encoding='utf-8', newline='\n') as f:
    f.write(addition)

print('appended toast styles')
