import React from 'react';
import { Calculator, TrendingDown, TrendingUp, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { formatPrice, PriceBreakdown } from '../utils/api';

interface PriceCalculatorProps {
  finalPrice: number;
  breakdown: PriceBreakdown | null;
  completionPercentage: number;
  isValid: boolean;
}

export function PriceCalculator({ 
  finalPrice, 
  breakdown, 
  completionPercentage, 
  isValid 
}: PriceCalculatorProps) {
  
  if (!breakdown) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5" />
            <span>Price Calculator</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="text-2xl font-bold text-gray-400 mb-2">
            {formatPrice(0)}
          </div>
          <p className="text-sm text-gray-500">
            Complete the form to see price estimation
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calculator className="h-5 w-5" />
            <span>Price Estimation</span>
          </div>
          <Badge 
            variant={isValid ? "default" : "secondary"}
            className={isValid ? "bg-green-600" : ""}
          >
            {Math.round(completionPercentage)}% Complete
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Final Price Display */}
        <div className="text-center">
          <div className="text-4xl font-bold text-green-600 mb-2">
            {formatPrice(finalPrice)}
          </div>
          <p className="text-sm text-gray-500">Estimated value</p>
          
          {breakdown.isSalvage && (
            <Badge variant="outline" className="mt-2 text-orange-600 border-orange-600">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Salvage Value
            </Badge>
          )}
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900 mb-3">Price Breakdown</h4>
          
          {/* Base Price */}
          <div className="flex justify-between items-center">
            <span className="text-sm">Base Price:</span>
            <span className="font-medium">{formatPrice(breakdown.basePrice)}</span>
          </div>

          {breakdown.isSalvage ? (
            /* Salvage Calculation */
            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-medium text-orange-800">Non-Functional Item</span>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span>Salvage Value ({(breakdown.salvageFactor * 100).toFixed(0)}%):</span>
                <span className="font-medium">{formatPrice(finalPrice)}</span>
              </div>
              <p className="text-xs text-orange-600 mt-2">
                Items that don't work are valued for their parts and materials
              </p>
            </div>
          ) : (
            /* Normal Calculation */
            <>
              {/* Age Depreciation */}
              {breakdown.ageDepreciation > 0 && (
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <TrendingDown className="h-4 w-4 text-red-500" />
                    <span>Age Depreciation:</span>
                  </div>
                  <span className="text-red-600 font-medium">-{breakdown.ageDepreciation}%</span>
                </div>
              )}

              {/* Other Deductions */}
              {breakdown.deductions.map((deduction, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <TrendingDown className="h-4 w-4 text-red-500" />
                    <span>{deduction.reason}:</span>
                  </div>
                  <span className="text-red-600 font-medium">-{deduction.percent}%</span>
                </div>
              ))}

              {/* Bonuses */}
              {breakdown.bonuses.map((bonus, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span>{bonus.reason}:</span>
                  </div>
                  <span className="text-green-600 font-medium">+{formatPrice(bonus.value)}</span>
                </div>
              ))}

              {/* Totals */}
              {(breakdown.totalDeductionPercent > 0 || breakdown.totalBonusValue > 0) && (
                <>
                  <Separator />
                  {breakdown.totalDeductionPercent > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Total Deductions:</span>
                      <span className="text-red-600 font-medium">
                        -{breakdown.totalDeductionPercent.toFixed(1)}%
                      </span>
                    </div>
                  )}
                  {breakdown.totalBonusValue > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Total Bonuses:</span>
                      <span className="text-green-600 font-medium">
                        +{formatPrice(breakdown.totalBonusValue)}
                      </span>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        <Separator />

        {/* Formula Information */}
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Info className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Price Formula</span>
          </div>
          <p className="text-xs text-blue-700">
            {breakdown.isSalvage ? 
              "Final Price = Base Price × Salvage Factor" :
              "Final Price = (Base Price × (1 - Σ Deductions %)) + Σ Bonuses"
            }
          </p>
        </div>

        {/* Accuracy Note */}
        <div className="text-xs text-gray-500 text-center space-y-1">
          <p className="flex items-center justify-center space-x-1">
            <CheckCircle className="h-3 w-3" />
            <span>Final price may vary ±10% based on actual inspection</span>
          </p>
          <p>• Free home pickup within 24 hours</p>
          <p>• Instant payment after verification</p>
        </div>
      </CardContent>
    </Card>
  );
}