import getLlmResponse from "./src/llm.js"
import { getVectorStore } from "./src/pinecone.js";

let question="what is the annual allowance for Earned / Privilege Leave (EL/PL)?"

const vectorStore=await getVectorStore()
const result=await vectorStore.similaritySearch(question,3)
const context=result.map((docs)=>docs.pageContent).join("\n")

const prompt = `Answer the question based on the context below. If the answer is not contained within the context, say "I don't know".

Context:
${context}
question: ${question}
Answer:`

let response=await getLlmResponse(prompt)
console.log(response)