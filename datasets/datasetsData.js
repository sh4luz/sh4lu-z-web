// datasetsData.js

export const datasetsData = [
    {
    id: "sinhala-mega-corpus",
    repo_id: "sh4lu-z/Sinhala-Mega-Corpus-v1",
    pretty_name: "Sinhala Mega Corpus v1",
    description: "Sinhala Mega Corpus v1 is a massive, meticulously curated, and high-quality text dataset designed to empower the Sinhala NLP ecosystem. It specifically addresses the 'low-resource' language challenge by aggregating over 320,000 diverse examples from premium open-source repositories including Wikipedia, mC4 (Common Crawl), CC100, and Common Voice transcripts. This corpus provides a rich linguistic variety, ranging from formal encyclopedic prose and news reporting to modern conversational patterns and spoken language transcripts. It serves as an ideal foundation for pre-training Large Language Models (LLMs), developing BERT-based architectures, and building high-efficiency tokenizers with high vocabulary coverage for the Sinhala language.",
    metadata: {
        language: ["si"],
        license: "cc-by-sa-4.0",
        size_categories: "100K<n<1M",
        task_categories: ["text-generation", "fill-mask"],
        tags: ["nlp", "sinhala", "text-corpus", "llm", "pre-training", "wikipedia", "mc4", "cc100", "sri-lanka"]
    },
    features: [
        { name: "text", dtype: "string" },
        { name: "source", dtype: "string" }
    ],
    splits: [
        { name: "train", num_examples: 323065 },
        { name: "validation", num_examples: 15000 }
    ],
    link: "https://huggingface.co/datasets/sh4lu-z/Sinhala-Mega-Corpus-v1"
},

    
    {
    id: "awesome-dataset-sinhala",
    repo_id: "sh4lu-z/awesome-dataset-sinhala",
    pretty_name: "Mixed Sinhala Corpus (1M+ Rows)",
    description: "The Mixed Sinhala Corpus is a high-volume, performance-optimized dataset featuring over 1.07 million rows of diverse Sinhala text data. This collection is specifically curated to bridge the data gap for large-scale Sinhala NLP projects, offering a massive volume of linguistic patterns for robust AI model training. The dataset is provided in Parquet format, fully optimized for seamless integration with Hugging Face's ecosystem. Whether you are pre-training a foundation model from scratch, conducting deep text-mining research, or fine-tuning existing LLMs like Llama or Mistral for better Sinhala fluency, this million-row corpus provides the necessary depth and scale. It serves as a critical resource for developers and researchers aiming to push the boundaries of Sinhala-centric Artificial Intelligence.",
    metadata: {
        language: ["si"],
        license: "apache-2.0",
        size_categories: "1M<n<10M",
        task_categories: ["text-generation", "fill-mask"],
        tags: ["sinhala", "lanka", "corpus", "nlp", "text-mining", "ai-training"]
    },
    features: [
        { name: "text", dtype: "string" }
    ],
    splits: [
        { name: "train", num_examples: 1079909 }
    ],
    link: "https://huggingface.co/datasets/sh4lu-z/awesome-dataset-sinhala"
},
    {
    id: "cc100-sinhala",
    repo_id: "sh4lu-z/CC100-sinhala",
    pretty_name: "CC100 Sinhala Cleaned Corpus",
    description: "This is a massive, cleaned version of the CC100 Sinhala subset, specifically processed for high-performance LLM training. The dataset contains a staggering 12,643,262 total sentences with 11,977,669 non-empty high-quality sentences, spanning over 1.5 billion characters (1,508,593,606). Derived from Meta's CC100 project, this corpus has been analyzed and structured to support large-scale pre-training tasks. With its vast coverage of web-crawled Sinhala text, it provides the linguistic depth necessary for models to understand complex grammar, diverse vocabulary, and contextual nuances. This dataset is a cornerstone for anyone looking to train state-of-the-market Sinhala language models or conduct intensive linguistic analysis at a billion-character scale.",
    metadata: {
        language: ["si"],
        license: "other", // CC100 සාමාන්‍යයෙන් Meta එකෙන් එන්නේ, ඒ නිසා license එක verify කරගන්න මචං
        size_categories: "10M<n<100M",
        task_categories: ["text-generation", "fill-mask"],
        tags: ["nlp", "sinhala", "cc100", "text-corpus", "pre-training", "large-scale"]
    },
    features: [
        { name: "text", dtype: "string" }
    ],
    splits: [
        { name: "train", num_examples: 12643262 }
    ],
    link: "https://huggingface.co/datasets/sh4lu-z/CC100-sinhala"
}

];
