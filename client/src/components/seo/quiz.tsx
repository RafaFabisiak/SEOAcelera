import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { seoQuestions, analyzeSEOAnswers } from '@/lib/seo-data';

interface QuizProps {
  onComplete: (analysis: any) => void;
}

export default function Quiz({ onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

  const question = seoQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / seoQuestions.length) * 100;

  const handleNext = () => {
    if (!selectedAnswer) {
      alert('Por favor, selecione uma opção.');
      return;
    }

    const newAnswers = { ...answers, [question.id]: selectedAnswer };
    setAnswers(newAnswers);

    if (currentQuestion < seoQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
    } else {
      const analysis = analyzeSEOAnswers(newAnswers);
      onComplete({ answers: newAnswers, ...analysis });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[seoQuestions[currentQuestion - 1].id] || '');
    }
  };

  return (
    <Card className="max-w-4xl mx-auto" data-testid="quiz-container">
      <CardHeader>
        <div className="text-center mb-6">
          <CardTitle className="text-2xl font-bold text-foreground mb-2">
            Diagnóstico SEO Personalizado
          </CardTitle>
          <p className="text-muted-foreground">
            Responda às perguntas para entender seu nível atual e receber recomendações específicas
          </p>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progresso do Diagnóstico</span>
            <span data-testid="quiz-progress">{currentQuestion + 1} de {seoQuestions.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Question Card */}
        <div className="bg-muted/50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-medium text-foreground mb-4" data-testid="current-question">
            {question.question}
          </h3>
          
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
            <div className="space-y-3">
              {question.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-card transition-colors">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer text-foreground">
                    {option.text}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            data-testid="button-previous"
          >
            Anterior
          </Button>
          <Button 
            onClick={handleNext}
            data-testid="button-next"
          >
            {currentQuestion === seoQuestions.length - 1 ? 'Finalizar' : 'Próxima'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
