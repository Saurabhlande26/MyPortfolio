Step 1 : For CI/CD create a yml file like below in folder
.github\workflows\deploy.yml file
Step 2 : add cred to github path
Go to Repo and Setting -> action -> Secrets and variable -> Actions
then create Repository secrets
SERVER_IP will be ssh key
SSH_PRIVATE_KEY will be inside text content copy and paste it
after that push code 

*** Note : Check logs if there is issue it will show in action tab
mostly server permission issue
Portfolio chatbot (Groq + Vercel Function)
The portfolio includes a floating AI assistant. The React widget calls /api/chat; the Vercel Function calls Groq using a server-side GROQ_API_KEY. The key is never placed in frontend code.
Local setup
1. Copy .env.example to .env and set GROQ_API_KEY to a key from GroqCloud.
2. Run npm install.
3. Run npx vercel dev from the project root to test both the Vite frontend and /api/chat locally. (The plain Vite dev server does not execute Vercel Functions.)
4. Open the local URL printed by the Vercel CLI and ask the assistant about skills, projects, or experience.
Without GROQ_API_KEY, the API returns a configuration response and the widget uses its local portfolio-data fallback for supported questions.
Deploy to Vercel
1. Import the repository into Vercel (or link it with vercel).
2. In Project → Settings → Environment Variables, add GROQ_API_KEY for Production and Preview as needed. Do not prefix it with VITE_.
3. Redeploy after adding or changing the variable.
4. Confirm the deployed /api/chat endpoint works by sending a message in the widget.
The function currently uses Groq model openai/gpt-oss-20b. Groq free-plan quotas and rate limits are separate from Vercel's Hobby usage limits.