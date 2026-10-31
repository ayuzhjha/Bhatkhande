# Creating frontend first : 

/src contains all pages and components 

use the following: 

for icons : https://lucide.dev/icons
            import { icon_name } from 'lucide-react';
            < icon_name />



## pages :
 
1. dashboard (done)
2. document (ongoing)
3. raagsearch (ongoing)
4. searchpage (done)
5. statistics (ongoing)

## components : 

1. navbar 
2. side nav 


# backend 
React
 ↓
Route
 ↓
Controller
 ↓
Service
 ↓
BaseX

# to create a service do 

FOR each raag

    FIND the RAAG node

    GET:
        name
        thaat
        jaati
        vadi
        samvadi
        arohan
        avarohan
        pakad

    COUNT compositions

    RETURN all of them

# up until now 

- Analyzed and normalized the 116 XML files.

- Classified compositions into Bhairav, Poorvi and Todi.

- Set up BaseX database and explored XQuery.

- Built backend APIs using Node.js and Express.

- Implemented search queries with filters and variable bindings.

- Built React + Vite frontend using MUI.

- Connected frontend filters with backend search APIs.

- Added search results and frontend pagination.

- Added dataset stats and charts using MUI X Charts.

- Fixed JSON response, query binding and rendering issues.

- Worked on displaying actual XML filenames in results.

- Checked dataset count mismatches and XML consistency.

- Improved UI with dropdown styling, active nav states and glass effects.



