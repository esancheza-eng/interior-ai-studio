# Esquema de Firestore - Interior AI Studio

## Colecciones Principales

### users
- uid (string)
- email (string)
- displayName (string)
- role: 'admin' | 'designer' | 'client'
- companyId (string)
- photoURL (string)
- createdAt (timestamp)

### companies
- id (string)
- name (string)
- logo (string)
- primaryColor (string)
- secondaryColor (string)
- whatsapp (string)
- email (string)
- address (string)
- plan: 'free' | 'pro' | 'enterprise'
- createdAt (timestamp)

### clients
- id (string)
- companyId (string)
- name (string)
- phone (string)
- whatsapp (string)
- email (string)
- address (string)
- city (string)
- notes (string)
- status: 'lead' | 'active' | 'inactive'
- photos (array of strings - Storage URLs)
- createdAt (timestamp)
- updatedAt (timestamp)

### projects
- id (string)
- companyId (string)
- clientId (string)
- name (string)
- type (string)
- areaM2 (number)
- selectedStyle (string)
- budget (number)
- startDate (timestamp)
- endDate (timestamp)
- status (string)
- materials (array)
- observations (string)
- createdBy (string - uid)

### quotes
- id (string)
- projectId (string)
- companyId (string)
- items (array of objects)
- subtotal (number)
- iva (number)
- total (number)
- pdfUrl (string)
- status: 'draft' | 'sent' | 'approved'

### ai_generations
- id (string)
- projectId (string)
- originalImageUrl (string)
- generatedImageUrl (string)
- promptUsed (string)
- style (string)
- changesApplied (array)
- createdAt (timestamp)

### appointments
- id (string)
- companyId (string)
- clientId (string)
- projectId (string)
- type: 'meeting' | 'site_visit' | 'installation' | 'delivery'
- date (timestamp)
- notes (string)
- reminderSent (boolean)

### catalog_items
- id (string)
- companyId (string)
- name (string)
- category (string)
- price (number)
- stock (number)
- imageUrl (string)
- specifications (object)

## Reglas de Seguridad (Firestore)

Las reglas deben restringir el acceso por `companyId` del usuario autenticado.

Ejemplo básico:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null && 
        resource.data.companyId == request.auth.token.companyId;
    }
  }
}
```

> **Importante**: Implementar reglas más estrictas por colección cuando se desarrolle el módulo de autenticación.
