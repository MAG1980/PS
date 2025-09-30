import './../global.css'
// App.js
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useEffect, useState} from 'react';
import {StatusBar} from 'expo-status-bar';
import {psList} from "@/data/psList"
import {PsList} from "@/data/types/psList";
import {resList} from "@/data/resList"
import {Ps} from "@/data/types/ps";

export default function App() {
    const quizData = [
        {
            id: 1,
            question: "Столица Франции",
            options: ["Лондон", "Берлин", "Париж", "Мадрид"],
            correct: "Париж"
        },
        {
            id: 2,
            question: "Самая высокая гора в мире",
            options: ["Килиманджаро", "Эверест", "Монблан", "Мак-Кинли"],
            correct: "Эверест"
        },
        {
            id: 3,
            question: "Сколько планет в Солнечной системе?",
            options: ["7", "8", "9", "10"],
            correct: "8"
        },
        {
            id: 4,
            question: "Самый большой океан на Земле",
            options: ["Атлантический", "Индийский", "Северный Ледовитый", "Тихий"],
            correct: "Тихий"
        }
    ];

    const [currentPS, setCurrentPS] = useState<Ps|null>(null)
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [showResults, setShowResults] = useState(false);
    const [answered, setAnswered] = useState(false);

    const currentQuestion = quizData[currentIndex];

    const getRandom = (psList: PsList) => {
        if (!Array.isArray(psList) || psList.length === 0) {
            throw new Error("Массив должен быть непустым");
        }
        const randomIndex = Math.floor(Math.random() * psList.length);
        return psList[randomIndex];
    }

    useEffect(() => {
        setCurrentPS(getRandom(psList))
    }, []);

    const handleAnswerSelect = (answer: string) => {
        console.log({answer})
        if (answered) return;

        setSelectedAnswer(answer);
        setAnswered(true);

        if (answer === currentQuestion.correct) {
            setScore(score + 1);
        }

        // Автопереход к следующему вопросу через 1.5 секунды
        setTimeout(() => {
            if (currentIndex < quizData.length - 1) {
                setCurrentIndex(currentIndex + 1);
                setSelectedAnswer(null);
                setAnswered(false);
            } else {
                setShowResults(true);
            }
        }, 1500);
    };

    const restartQuiz = () => {
        setCurrentIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowResults(false);
        setAnswered(false);
    };

    const getOptionStyles = (option: string) => {
        if (!selectedAnswer) {
            return "bg-white border-gray-300 active:scale-95";
        }

        if (option === currentQuestion.correct) {
            return "bg-green-500 border-green-600";
        }

        if (option === selectedAnswer && option !== currentQuestion.correct) {
            return "bg-red-500 border-red-600";
        }

        return "bg-white border-gray-300 opacity-60";
    };

    const getOptionTextStyles = (option: string) => {
        if (selectedAnswer && (option === currentQuestion.correct || option === selectedAnswer)) {
            return "text-white font-semibold";
        }
        return "text-gray-800";
    };

    if (showResults) {
        return (
            <View className="flex-1 bg-gradient-to-b from-primary-50 to-blue-100 justify-center items-center p-6">
                <StatusBar style="dark"/>

                <View className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl shadow-black/20">
                    <Text className="text-4xl font-bold text-center text-gray-900 mb-4">
                        🎉 Результаты
                    </Text>

                    <View className="items-center mb-6">
                        <Text className="text-6xl font-black text-primary-600 mb-2">
                            {score}/{quizData.length}
                        </Text>
                        <Text className="text-lg text-gray-600 text-center">
                            {score === quizData.length ? 'Идеальный результат! 🏆' :
                                score >= quizData.length * 0.7 ? 'Отличная работа! 👍' :
                                    score >= quizData.length * 0.5 ? 'Хороший результат! 💪' :
                                        'Продолжайте учиться! 📚'}
                        </Text>
                    </View>

                    <TouchableOpacity
                        onPress={restartQuiz}
                        className="bg-primary-600 py-4 rounded-2xl shadow-lg shadow-primary-600/25 active:shadow-none active:scale-95 transition-all"
                    >
                        <Text className="text-white text-xl font-semibold text-center">
                            Пройти еще раз
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const progress = ((currentIndex + 1) / quizData.length) * 100;

    return (
        <View className="flex-1 bg-gradient-to-b from-primary-50 to-blue-100">
            <StatusBar style="dark"/>

            {/* Хедер с прогрессом */}
            <View className="pt-16 px-6 pb-4 bg-white/80 backdrop-blur-sm">
                <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-lg font-semibold text-gray-700">
                        Вопрос {currentIndex + 1} из {quizData.length}
                    </Text>
                    <Text className="text-lg font-bold text-primary-600">
                        Счет: {score}
                    </Text>
                </View>

                {/* Прогресс-бар */}
                <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <View
                        className="h-full bg-primary-500 rounded-full transition-all duration-300"
                        style={{width: `${progress}%`}}
                    />
                </View>
            </View>

            {/* Основной контент */}
            <View className="flex-1 p-6">
                {/* Вопрос */}
                <View className="bg-white rounded-3xl p-6 shadow-xl shadow-black/10 mb-6 border border-white/50">
                    <Text className="text-2xl font-bold text-gray-900 text-center leading-8">
                        {currentPS?.name}
                    </Text>
                </View>

                {/* Варианты ответов */}
                <FlatList
                    data={resList}
                    keyExtractor={(res, index) => index.toString()}
                    renderItem={({item}) => (
                        <TouchableOpacity
                            onPress={() => handleAnswerSelect(item.name)}
                            disabled={answered}
                            className={`
                border-2 rounded-2xl p-4 mb-3 shadow-sm
                transition-all duration-200
                ${getOptionStyles(item.name)}
                ${!answered ? 'active:scale-95 active:shadow-none' : ''}
              `}
                        >
                            <Text className={`text-lg text-center ${getOptionTextStyles(item.name)}`}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    )}
                    showsVerticalScrollIndicator={false}
                    className="flex-1"
                />

                {/* Индикатор результата */}
                {selectedAnswer && (
                    <View className="bg-white rounded-2xl p-4 mt-4 shadow-lg border border-gray-100">
                        <Text className="text-center text-lg font-semibold mb-1">
                            {selectedAnswer === currentPS?.resName ? '✅ Правильно!' : '❌ Неправильно!'}
                        </Text>
                        <Text className="text-center text-gray-600">
                            {selectedAnswer === currentPS?.resName
                                ? 'Отличный ответ!'
                                : `Правильный ответ: ${currentPS?.resName}`
                            }
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}