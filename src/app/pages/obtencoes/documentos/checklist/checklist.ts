import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Breadcrumb } from '../../../../componentes/breadcrumb/breadcrumb';

interface Validacao {
  status: string;
  descricao: string;
  resposta: string;
  numero: string;
  mensagens: string[];
}

interface Categoria {
  nome: string;
  validacoes: Validacao[];
}

@Component({
  selector: 'app-checklist',
  imports: [Breadcrumb, CommonModule],
  templateUrl: './checklist.html',
  styleUrl: './checklist.css',
})
export class Checklist {
  categorias: Categoria[] = [
    {
      nome: "Documentação",
      validacoes: [
        {
          status: "Aprovado",
          descricao: "Verificação dos documentos apresentados",
          resposta: "Documentação regular",
          numero: "1",
          mensagens: [
            "Todos os documentos foram apresentados.",
            "Os documentos estão dentro da validade."
          ]
        },
        {
          status: "Pendente",
          descricao: "Verificação de assinatura",
          resposta: "Assinatura não identificada",
          numero: "2",
          mensagens: [
            "Documento sem assinatura.",
            "É necessário apresentar documento assinado."
          ]
        }
      ]
    },
    {
      nome: "Dados Cadastrais",
      validacoes: [
        {
          status: "Reprovado",
          descricao: "Validação dos dados cadastrais",
          resposta: "Dados inconsistentes",
          numero: "3",
          mensagens: [
            "CPF não corresponde ao cadastro.",
            "Nome informado apresenta divergências."
          ]
        }
      ]
    }
  ];
}
