import { StreamChat } from "stream-chat";
import { apiKey, serverClient } from "../serverClient";
import { Agentplatform, AIAgent } from "./types";
import { OpenAIAgent } from "./openai/OpenAIAgent";

export const createAgent=async(
    user_id:string,
    platform:Agentplatform,
    channel_type:string,
    channel_id:string
):Promise<AIAgent>=>{
    const token=serverClient.createToken(user_id);
    const chatClient=new StreamChat(apiKey,undefined,{allowServerSideConnect:true});
    await chatClient.connectUser({id:user_id},token);
    const channel=chatClient.channel(channel_type,channel_id);
    await channel.watch();

    switch(platform){
        case Agentplatform.WRITING_ASSISTANT:
        case Agentplatform.OPENAI:
            return new OpenAIAgent(chatClient,channel)
        default:
            throw new Error(`Unsupported agent platform: ${platform}`)
    }
}