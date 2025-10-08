import React, { useState, useCallback } from 'react';
import { Upload, X, Calendar, FileImage } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Question } from '../utils/questionnaires';
import { apiService } from '../utils/api';

interface QuestionnaireFormProps {
  questions: Question[];
  answers: Record<string, any>;
  onAnswerChange: (questionId: string, value: any) => void;
  onImagesChange?: (images: string[]) => void;
}

export function QuestionnaireForm({ 
  questions, 
  answers, 
  onAnswerChange, 
  onImagesChange 
}: QuestionnaireFormProps) {
  const [uploadingImages, setUploadingImages] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImages(true);
    try {
      const fileArray = Array.from(files);
      const uploadedImages = await apiService.uploadImages(fileArray);
      
      const newImages = [...images, ...uploadedImages].slice(0, 5); // Max 5 images
      setImages(newImages);
      onImagesChange?.(newImages);
      
      // Also update answers if there's an images question
      const imageQuestion = questions.find(q => q.id === 'images');
      if (imageQuestion) {
        onAnswerChange('images', newImages);
      }
    } catch (error) {
      console.error('Error uploading images:', error);
    } finally {
      setUploadingImages(false);
    }
  }, [images, onImagesChange, onAnswerChange, questions]);

  const removeImage = useCallback((index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    onImagesChange?.(newImages);
    
    // Also update answers
    const imageQuestion = questions.find(q => q.id === 'images');
    if (imageQuestion) {
      onAnswerChange('images', newImages);
    }
  }, [images, onImagesChange, onAnswerChange, questions]);

  const renderQuestion = (question: Question) => {
    const value = answers[question.id] || '';

    switch (question.type) {
      case 'select':
        return (
          <div key={question.id} className="space-y-3">
            <Label className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Select
              value={value}
              onValueChange={(value: string) => onAnswerChange(question.id, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={question.placeholder || "Select an option"} />
              </SelectTrigger>
              <SelectContent>
                {question.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );

      case 'radio':
        return (
          <div key={question.id} className="space-y-3">
            <Label className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <RadioGroup
              value={value}
              onValueChange={(value: string) => onAnswerChange(question.id, value)}
            >
              <div className="grid grid-cols-1 gap-3">
                {question.options?.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={`${question.id}-${option.value}`} />
                    <Label 
                      htmlFor={`${question.id}-${option.value}`}
                      className="cursor-pointer"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        );

      case 'text':
        return (
          <div key={question.id} className="space-y-3">
            <Label htmlFor={question.id} className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={question.id}
              type="text"
              value={value}
              onChange={(e) => onAnswerChange(question.id, e.target.value)}
              placeholder={question.placeholder}
              required={question.required}
            />
          </div>
        );

      case 'number':
        return (
          <div key={question.id} className="space-y-3">
            <Label htmlFor={question.id} className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Input
              id={question.id}
              type="number"
              value={value}
              onChange={(e) => onAnswerChange(question.id, parseInt(e.target.value) || 0)}
              placeholder={question.placeholder}
              min={question.min}
              max={question.max}
              required={question.required}
            />
          </div>
        );

      case 'date':
        return (
          <div key={question.id} className="space-y-3">
            <Label htmlFor={question.id} className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <div className="relative">
              <Input
                id={question.id}
                type="date"
                value={value}
                onChange={(e) => onAnswerChange(question.id, e.target.value)}
                required={question.required}
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        );

      case 'textarea':
        return (
          <div key={question.id} className="space-y-3">
            <Label htmlFor={question.id} className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <Textarea
              id={question.id}
              value={value}
              onChange={(e) => onAnswerChange(question.id, e.target.value)}
              placeholder={question.placeholder}
              rows={3}
              required={question.required}
            />
          </div>
        );

      case 'file':
        return (
          <div key={question.id} className="space-y-4">
            <Label className="text-base font-medium">
              {question.label}
              {question.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            
            {/* Image Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              
              {/* Upload Button */}
              {images.length < (question.maxFiles || 5) && (
                <label className="border-2 border-dashed border-gray-300 rounded-lg h-24 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all">
                  <div className="flex flex-col items-center space-y-1">
                    {uploadingImages ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
                    ) : (
                      <>
                        <Upload className="h-6 w-6 text-gray-400" />
                        <span className="text-sm text-gray-500">Add Photo</span>
                      </>
                    )}
                  </div>
                  <Input
                    type="file"
                    accept={question.accept || "image/*"}
                    multiple={question.multiple}
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploadingImages}
                  />
                </label>
              )}
            </div>
            
            <p className="text-sm text-gray-500 flex items-center">
              <FileImage className="h-4 w-4 mr-1" />
              You can upload up to {question.maxFiles || 5} photos to get a more accurate quote
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  // Group questions by category for better organization
  const basicQuestions = questions.filter(q => 
    ['brand', 'model', 'type', 'deviceType', 'applianceType'].includes(q.id)
  );
  
  const specificationQuestions = questions.filter(q => 
    ['capacity', 'storage', 'ram', 'processor', 'powerRating', 'screenSize'].includes(q.id)
  );
  
  const conditionQuestions = questions.filter(q => 
    ['age', 'workingCondition', 'screenCondition', 'batteryCondition', 'issues', 'damages', 'repairs'].includes(q.id)
  );
  
  const accessoryQuestions = questions.filter(q => 
    ['warranty', 'accessories', 'remoteAvailability', 'lastService'].includes(q.id)
  );
  
  const mediaQuestions = questions.filter(q => 
    ['images', 'description'].includes(q.id)
  );

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      {basicQuestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {basicQuestions.map(renderQuestion)}
          </CardContent>
        </Card>
      )}

      {/* Specifications */}
      {specificationQuestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Specifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {specificationQuestions.map(renderQuestion)}
          </CardContent>
        </Card>
      )}

      {/* Condition Assessment */}
      {conditionQuestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Condition Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {conditionQuestions.map(renderQuestion)}
          </CardContent>
        </Card>
      )}

      {/* Accessories & Warranty */}
      {accessoryQuestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Accessories & Warranty</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {accessoryQuestions.map(renderQuestion)}
          </CardContent>
        </Card>
      )}

      {/* Media & Additional Information */}
      {mediaQuestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Photos & Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {mediaQuestions.map(renderQuestion)}
          </CardContent>
        </Card>
      )}
    </div>
  );
}