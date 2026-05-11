import sys; sys.stdout.reconfigure(encoding='utf-8')

filepath = r'src\pages\AdminDashboard.tsx'
with open(filepath, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Show lines 895-910 to see exact content
print("--- Lines 895-910 ---")
for i in range(894, 910):
    print(f'{i+1}: {repr(lines[i])}')
