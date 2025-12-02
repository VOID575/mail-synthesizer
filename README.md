# Mail synthesizer

## 1. Installation Steps

### Prerequisites
* **Node.js** (v18+)
* **npm** or **yarn**
* **n8n Account** (Cloud or local Docker instance)
* **Google Account** (for the Gmail API)

The project is available at https://github.com/VOID575/mail-synthesizer

## Running the code

Go in the `mail-synthesizer/frontend` directory with `cd frontend` 

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

Then run `npx n8n` and open the web application.

Create a new project and import the file `mail-synthesizer/workflows/mail-synthesizer.json`.

Thus, you have to enter your credentials in the following node of n8n :
- All the Gmail nodes
- All the gemini nodes

Finally, activate the workflows and refresh the application.

### B. Backend Configuration (n8n Automation)
The business logic is managed by an n8n workflow acting as an API Gateway.

1.  **Webhook Node:**
    * Method: `POST`
    * Authentication: `None` (for the prototype)
    * Path: `/send-email`
2.  **Gmail Node:**
    * Resource: `Message`
    * Operation: `Reply` (to keep the thread) or `Send`
    * Mapping: Using expressions to bind inputs (`{{ $json.text }}`, `{{ $json.to }}`).

---

## 2. Selected Architecture

The architecture follows a decoupled **Serverless / Low-code** model. The React frontend manages state and interactivity, while n8n orchestrates external API calls (Gmail, AI, etc.).

### Architecture Diagram

```mermaid
graph TD
    User((User)) -->|Action: Reply| UI[Frontend React/TS]
    
    subgraph "Client Application"
        UI -->|Type Validation| Interface[TypeScript Interface]
        Interface -->|Payload Construction| Service["API Service (Fetch)"]
    end
    
    Service -->|POST Request| N8N[n8n Webhook]
    
    subgraph "Backend Automation"
        N8N -->|JSON Parsing| Logic{Logic}
        Logic -->|ID Extraction| Gmail[Gmail Node]
        Gmail -->|SMTP| External((Google Servers))
        Gmail -.->|API Return| Response[JSON Response]
    end
    
    Response -->|Promise Resolve| Toast[Sonner Notification]
```

### Structural Technical Choices

* **Strict Typing (TypeScript):** Use of interfaces (`Email`, `SendEmailPayload`) to ensure data consistency between the React form and the payload expected by the n8n webhook.
* **Hybrid Mock Data:** Use of a `data.json` file to simulate the database, hydrated at runtime (conversion of ISO string to `Date` objects).
* **Asynchronous User Feedback:** Use of **Sonner** (Toasts) with Promises to manage loading states (`Loading`, `Success`, `Error`) without blocking the interface.
* **Headless Components:** Use of **Tiptap** for the email editor to decouple editing logic from visual styling (Tailwind).

### 3. Difficulties Encountered and Solutions

#### A. n8n Response Format
* **Problem:** n8n returns an array of objects (`[{ data }]`) by default, even for a single response. The TypeScript code, expecting a simple object, generated errors or `undefined` values.
* **Solution:** Implementation of normalization logic in the service layer:
    ```typescript
    const result = await response.json();
    const data = Array.isArray(result) ? result[0] : result; // Automatic extraction
    ```

#### B. Threading Management
* **Problem:** Sent replies appeared as new isolated emails in the recipient's inbox.
* **Solution:**
    1.  Added `threadId` and `providerId` (Message-ID) fields to the local data model.
    2.  Transmission of the original message ID (`replyToMessageId`) in the payload.
    3.  Configuration of the n8n Gmail node in "Reply" mode using this ID to insert the correct `In-Reply-To` headers.

#### C. Immediate Execution of React Handlers
* **Problem:** *"Void function return value is used"* error on buttons. The email was sent as soon as the component rendered.
* **Solution:** Correction of JSX syntax to pass a function definition rather than its execution:
    * *Incorrect:* `onClick={handleSend()}`
    * *Correct:* `onClick={() => handleSend()}`

#### D. Rich Text vs Plain Text Conversion
* **Problem:** Sending plain text (`\n`) did not allow for professional formatting, but raw HTML is risky.
* **Solution:** Integration of **Tiptap** to generate clean HTML on the client side, and sending a multipart payload (`html` + `text`) to ensure compatibility with all email clients.

### 4. Results Obtained and Potential Limits

#### Results
* **Functionality:** Email client capable of listing messages and sending real replies via Gmail.
* **Performance:** Fluid interface thanks to Vite and no page reloading (SPA).
* **Developer Experience:** Robust and maintainable code thanks to strong typing and modular structure.

#### Limits and Future Improvements
* **Interface to register and use specific credentials:**
    * *Current:* The user has to manually configure its credentials in the n8n project.
    * *Improvement:* Add an interface that permits the user to log in its gmail and gemini account
* **Add a test bundle:**
    * *Current:* No test are avaible for the project
    * *Improvement:* Develop a bundle of test in order to constantly verify if the application behavior is unchanged after the integration of a feature