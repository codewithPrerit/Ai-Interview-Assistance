import * as pdfjsLib from 'pdfjs-dist';
import { FileUploadResult } from '../types';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export class ResumeParserService {
  private static instance: ResumeParserService;

  private constructor() {}

  public static getInstance(): ResumeParserService {
    if (!ResumeParserService.instance) {
      ResumeParserService.instance = new ResumeParserService();
    }
    return ResumeParserService.instance;
  }

  /**
   * Parse resume file and extract text content
   */
  async parseResumeFile(file: File): Promise<FileUploadResult> {
    try {
      // Validate file type
      if (!this.isValidFileType(file)) {
        return {
          success: false,
          error: 'Please upload a PDF or DOCX file.'
        };
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        return {
          success: false,
          error: 'File size must be less than 5MB.'
        };
      }

      let text = '';

      if (file.type === 'application/pdf') {
        text = await this.extractPDFText(file);
      } else if (this.isDocxFile(file)) {
        text = await this.extractDocxText(file);
      } else {
        return {
          success: false,
          error: 'Unsupported file format.'
        };
      }

      return {
        success: true,
        text: text.trim()
      };
    } catch (error) {
      console.error('Error parsing resume:', error);
      return {
        success: false,
        error: 'Failed to parse resume. Please try again.'
      };
    }
  }

  /**
   * Extract structured information from resume text
   */
  extractCandidateInfo(resumeText: string): {
    name?: string;
    email?: string;
    phone?: string;
    experience?: string;
    skills?: string;
  } {
    const info: any = {};

    // Extract name (first line or pattern)
    info.name = this.extractName(resumeText);

    // Extract email
    info.email = this.extractEmail(resumeText);

    // Extract phone
    info.phone = this.extractPhone(resumeText);

    // Extract experience (years)
    info.experience = this.extractExperience(resumeText);

    // Extract skills
    info.skills = this.extractSkills(resumeText);

    return info;
  }

  /**
   * Extract text from PDF file using PDF.js
   */
  private async extractPDFText(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = '';

    // Extract text from all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();

      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');

      fullText += pageText + '\n';
    }

    return fullText;
  }

  /**
   * Extract text from DOCX file (basic implementation)
   */
  private async extractDocxText(file: File): Promise<string> {
    // For DOCX parsing, you would typically use a library like mammoth.js
    // This is a simplified implementation that returns file name as fallback
    return `DOCX parsing not implemented. File: ${file.name}`;
  }

  /**
   * Extract name from resume text
   */
  private extractName(text: string): string {
    const lines = text.split('\n').filter(line => line.trim());

    // Try first non-empty line
    if (lines.length > 0) {
      const firstLine = lines[0].trim();
      // Check if it looks like a name (no numbers, reasonable length)
      if (firstLine.length < 50 && !/\d/.test(firstLine) && !/[@\.com]/.test(firstLine)) {
        return firstLine;
      }
    }

    // Try to find name patterns
    const namePatterns = [
      /^([A-Z][a-z]+ [A-Z][a-z]+)/m,
      /Name\s*:?\s*([A-Z][a-z]+ [A-Z][a-z]+)/i
    ];

    for (const pattern of namePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1];
      }
    }

    return '';
  }

  /**
   * Extract email from resume text
   */
  private extractEmail(text: string): string {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const match = text.match(emailRegex);
    return match ? match[0] : '';
  }

  /**
   * Extract phone number from resume text
   */
  private extractPhone(text: string): string {
    const phonePatterns = [
      /\+?1?[-.\s]?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/,
      /(\d{10})/,
      /\+\d{1,3}[-.\s]?\d{3,4}[-.\s]?\d{3,4}[-.\s]?\d{3,4}/
    ];

    for (const pattern of phonePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[0];
      }
    }

    return '';
  }

  /**
   * Extract years of experience
   */
  private extractExperience(text: string): string {
    const expPatterns = [
      /(\d+)[\s+]years?\s+of\s+experience/i,
      /(\d+)[\s+]yrs?\s+experience/i,
      /experience\s*:?\s*(\d+)\s*years?/i
    ];

    for (const pattern of expPatterns) {
      const match = text.match(pattern);
      if (match) {
        return `${match[1]} years`;
      }
    }

    return '';
  }

  /**
   * Extract skills from resume text
   */
  private extractSkills(text: string): string {
    const skillKeywords = [
      'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java',
      'HTML', 'CSS', 'SQL', 'MongoDB', 'Express', 'Vue', 'Angular',
      'Docker', 'Kubernetes', 'AWS', 'Azure', 'Git', 'Redux', 'GraphQL'
    ];

    const foundSkills = skillKeywords.filter(skill => 
      new RegExp(skill, 'i').test(text)
    );

    return foundSkills.join(', ');
  }

  /**
   * Validate file type
   */
  private isValidFileType(file: File): boolean {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    return validTypes.includes(file.type);
  }

  /**
   * Check if file is DOCX
   */
  private isDocxFile(file: File): boolean {
    return file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
           file.name.toLowerCase().endsWith('.docx');
  }
}

export const resumeParserService = ResumeParserService.getInstance();