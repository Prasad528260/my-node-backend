import { z } from "zod";
import { Header } from "./utils.js";

export const apiKeySchema = z.object({
    [Header.API_KEY]: z.string().min(1, 'API key is required')
});


