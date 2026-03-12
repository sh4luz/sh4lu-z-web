// datasetsData.js

export const datasetsData = [
    {
        id: "sinhala-mega-corpus",
        repo_id: "sh4lu-z/Sinhala-Mega-Corpus-v1",
        pretty_name: "Sinhala Mega Corpus v1",
        description: "A comprehensive, high-quality Sinhala text corpus designed for LLM pre-training and various NLP tasks. Aggregated from Wikipedia, mC4, and CC100.",
        metadata: {
            language: ["si"],
            license: "cc-by-sa-4.0",
            size_categories: "100K<n<1M",
            task_categories: ["text-generation", "fill-mask"],
            tags: ["nlp", "sinhala", "text-corpus", "llm", "pre-training", "wikipedia", "mc4", "cc100"]
        },
        features: [
            { name: "text", dtype: "string" },
            { name: "source", dtype: "string" }
        ],
        splits: [
            { name: "train", num_examples: 323065 },
            { name: "validation", num_examples: 15000 }
        ],
        link: "https://huggingface.co/sh4lu-z/Sinhala-Mega-Corpus-v1"
    },
    {
        id: "sinhala-instruct",
        repo_id: "sh4lu-z/Sinhala-Instruct-Dataset",
        pretty_name: "Sinhala Instruct Dataset",
        description: "Instruction fine-tuning dataset for Sinhala language models. Contains high quality instruction-response pairs.",
        metadata: {
            language: ["si", "en"],
            license: "apache-2.0",
            size_categories: "10K<n<100K",
            task_categories: ["text-generation", "question-answering"],
            tags: ["instruction-tuning", "sinhala", "sft", "conversational"]
        },
        features: [
            { name: "instruction", dtype: "string" },
            { name: "input", dtype: "string" },
            { name: "output", dtype: "string" }
        ],
        splits: [
            { name: "train", num_examples: 52000 }
        ],
        link: "#"
    }
];