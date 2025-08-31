#!/usr/bin/env node

import { program } from 'commander';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger } from '../src/utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

class FoxProAssessment {
  constructor(projectPath) {
    this.projectPath = projectPath;
    this.results = {
      files: [],
      complexity: 'low',
      estimatedHours: 0,
      riskFactors: [],
      recommendations: [],
    };
  }

  async analyze() {
    logger.info(`Starting FoxPro assessment for: ${this.projectPath}`);
    
    try {
      await this.scanFiles();
      await this.analyzeComplexity();
      await this.generateRecommendations();
      
      return this.results;
    } catch (error) {
      logger.error('Assessment failed:', error);
      throw error;
    }
  }

  async scanFiles() {
    const files = await this.getProjectFiles(this.projectPath);
    this.results.files = files;
    logger.info(`Found ${files.length} FoxPro files`);
  }

  async getProjectFiles(dirPath) {
    const files = [];
    const extensions = ['.prg', '.scx', '.sct', '.vcx', '.vct', '.frx', '.frt', '.dbf', '.fpt', '.cdx'];
    
    try {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        
        if (entry.isDirectory()) {
          files.push(...await this.getProjectFiles(fullPath));
        } else if (extensions.some(ext => entry.name.toLowerCase().endsWith(ext))) {
          const stats = await fs.stat(fullPath);
          files.push({
            path: fullPath,
            name: entry.name,
            size: stats.size,
            type: path.extname(entry.name).toLowerCase(),
          });
        }
      }
    } catch (error) {
      logger.warn(`Cannot read directory ${dirPath}:`, error.message);
    }
    
    return files;
  }

  async analyzeComplexity() {
    const { files } = this.results;
    const totalFiles = files.length;
    const totalSize = files.reduce((sum, f) => sum + f.size, 0);
    const hasReports = files.some(f => f.type === '.frx');
    const hasClasses = files.some(f => f.type === '.vcx');
    const hasDataCursors = files.some(f => f.type === '.dbf');
    
    // Complexity scoring
    let complexityScore = 0;
    
    if (totalFiles > 100) complexityScore += 3;
    else if (totalFiles > 50) complexityScore += 2;
    else if (totalFiles > 20) complexityScore += 1;
    
    if (totalSize > 100 * 1024 * 1024) complexityScore += 3; // >100MB
    else if (totalSize > 50 * 1024 * 1024) complexityScore += 2; // >50MB
    else if (totalSize > 10 * 1024 * 1024) complexityScore += 1; // >10MB
    
    if (hasReports) complexityScore += 2;
    if (hasClasses) complexityScore += 2;
    if (hasDataCursors) complexityScore += 1;
    
    // Determine complexity level
    if (complexityScore >= 8) {
      this.results.complexity = 'high';
      this.results.estimatedHours = 200 + (totalFiles * 2);
    } else if (complexityScore >= 4) {
      this.results.complexity = 'medium';
      this.results.estimatedHours = 80 + (totalFiles * 1.5);
    } else {
      this.results.complexity = 'low';
      this.results.estimatedHours = 40 + totalFiles;
    }
    
    logger.info(`Complexity: ${this.results.complexity}, Estimated hours: ${this.results.estimatedHours}`);
  }

  async generateRecommendations() {
    const { files, complexity } = this.results;
    const recommendations = [];
    
    if (complexity === 'high') {
      recommendations.push('Consider phased migration approach');
      recommendations.push('Implement comprehensive testing strategy');
      recommendations.push('Plan for extended timeline (3-6 months)');
    }
    
    if (files.some(f => f.type === '.frx')) {
      recommendations.push('Reports will require manual redesign for web platform');
    }
    
    if (files.some(f => f.type === '.vcx')) {
      recommendations.push('Custom controls need modern equivalents');
    }
    
    if (files.filter(f => f.type === '.dbf').length > 20) {
      recommendations.push('Consider database normalization during migration');
    }
    
    recommendations.push('Backup all data before starting migration');
    recommendations.push('Consider API-first approach for business logic');
    
    this.results.recommendations = recommendations;
  }
}

program
  .name('assess-foxpro')
  .description('FoxPro project assessment tool')
  .version('1.0.0');

program
  .option('-p, --path <path>', 'Path to FoxPro project directory')
  .option('-o, --output <file>', 'Output assessment to JSON file')
  .option('--verbose', 'Verbose logging')
  .action(async (options) => {
    if (!options.path) {
      console.error('Error: Project path is required');
      program.help();
    }
    
    try {
      const assessment = new FoxProAssessment(options.path);
      const results = await assessment.analyze();
      
      if (options.output) {
        await fs.writeFile(options.output, JSON.stringify(results, null, 2));
        console.log(`Assessment saved to: ${options.output}`);
      } else {
        console.log('\n=== FoxPro Assessment Results ===');
        console.log(`Files found: ${results.files.length}`);
        console.log(`Complexity: ${results.complexity}`);
        console.log(`Estimated hours: ${results.estimatedHours}`);
        console.log('\nRecommendations:');
        results.recommendations.forEach(rec => console.log(`  • ${rec}`));
      }
    } catch (error) {
      console.error('Assessment failed:', error.message);
      process.exit(1);
    }
  });

program.parse();