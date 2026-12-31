import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";
import {PineconeEmbeddings,PineconeStore} from "@langchain/pinecone"

//1024 dimensions
export const embeddings=new PineconeEmbeddings({
  model:"multilingual-e5-large"
  
})


const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY


export const getPineconeIndex=pc.index("company-policy")
export const namespace="nexovian-policy"

export const getVectorStore = async () => {
  return await PineconeStore.fromExistingIndex(embeddings, {
    pineconeIndex: getPineconeIndex,
    namespace,
  });
};