import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import {embeddings,namespace,getPineconeIndex} from "./pinecone.js"
const loader=new PDFLoader("./data/company-policy.pdf")
const docs=await loader.load()
// console.log(docs[0].pageContent)


const textSplitter=new RecursiveCharacterTextSplitter({
  chunkSize:500,
  chunkOverlap:100
})

const chunks=await textSplitter.splitDocuments(docs)
console.log(chunks)

await PineconeStore.fromDocuments(chunks, embeddings, {
  namespace,
  pineconeIndex: getPineconeIndex,
});
console.log("all data stored in vector db")