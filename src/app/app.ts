import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Ticket {
  cliente: string;
  problema: string;
}

@Component({
  selector: 'app-root',
  standalone: true, // Garante que é um componente moderno
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  // O Estado da aplicação: Lista de Tickets usando Signals
  tickets = signal<Ticket[]>([
    { cliente: 'Bruno Favalli', problema: 'Comando NG não funciona' },
    { cliente: 'Bruno Favalli', problema: 'Computador demorando para criar a aplicaçao' },
  ]);

  // Variáveis comuns para o formulário (melhor integração com ngModel)
  nomeCliente = '';
  descricaoProblema = '';

  // Signal para controlar qual ticket está sendo editado
  ticketSendoEditado = signal<Ticket | null>(null);

  /** * CADASTRAR NOVO TICKET
   */
  adicionarTicket() {
    if (this.nomeCliente.trim() && this.descricaoProblema.trim()) {
      const novoTicket: Ticket = { 
        cliente: this.nomeCliente, 
        problema: this.descricaoProblema 
      };

      // Adiciona no início da lista (Reatividade com Signals)
      this.tickets.update(lista => [novoTicket, ...lista]);
      this.limparCampos();
    } else {
      alert('Por favor, preencha o nome do cliente e o problema.');
    }
  }

  /**
   * RESOLVER TICKET (Excluir da lista)
   */
  resolverTicket(ticket: Ticket) {
    this.tickets.update(lista => lista.filter(t => t !== ticket));
  }

  /**
   * MODO EDIÇÃO
   */
  prepararEdicao(ticket: Ticket) {
    this.ticketSendoEditado.set(ticket);
    this.nomeCliente = ticket.cliente;
    this.descricaoProblema = ticket.problema;
  }

  salvarAlteracoes() {
    this.tickets.update(lista => lista.map(t => {
      if (t === this.ticketSendoEditado()) {
        return { cliente: this.nomeCliente, problema: this.descricaoProblema };
      }
      return t;
    }));
    this.cancelarEdicao();
  }

  cancelarEdicao() {
    this.ticketSendoEditado.set(null);
    this.limparCampos();
  }

  private limparCampos() {
    this.nomeCliente = '';
    this.descricaoProblema = '';
  }
}