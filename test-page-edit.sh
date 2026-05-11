cat << 'INNER_EOF' > /tmp/page-patch.js
const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf-8');
content = content.replace('fieldConfig={{}}', '');
content = content.replace('estimatedHours: 1\n          }}', `estimatedHours: 1
          }}
          fieldConfig={{
            title: { colSpan: { xs: 12, md: 6 } },
            priority: { colSpan: { xs: 12, md: 6 } },
            reproducible: { colSpan: { xs: 12, md: 4 } },
            estimatedHours: { colSpan: { xs: 12, md: 8 } }
          }}`);
fs.writeFileSync('src/app/page.tsx', content);
INNER_EOF
node /tmp/page-patch.js
